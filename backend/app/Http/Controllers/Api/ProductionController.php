<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\EtlRun;
use App\Models\ProductionRecord;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class ProductionController extends Controller
{
    public function login(Request $request): JsonResponse
    {
        $email = trim((string) $request->input('email', ''));
        $password = (string) $request->input('password', '');

        if (User::count() === 0) {
            foreach ([
                ['name' => 'Aditya Rahman', 'email' => 'aditya.rahman@plant-ops.id'],
                ['name' => 'Nadia Putri', 'email' => 'nadia.putri@plant-ops.id'],
                ['name' => 'System Admin', 'email' => 'admin@plant-ops.id'],
            ] as $u) {
                User::updateOrCreate(
                    ['email' => $u['email']],
                    ['name' => $u['name'], 'password' => Hash::make('demo1234')],
                );
            }
        }

        $user = User::where('email', $email)->first();
        if (! $user || ! Hash::check($password, $user->password)) {
            return response()->json([
                'ok' => false,
                'message' => 'Email atau password salah.',
            ], 401);
        }

        $access = $this->userAccessMap()[$user->email] ?? [];
        if (($access['status'] ?? 'Aktif') === 'Nonaktif') {
            return response()->json([
                'ok' => false,
                'message' => 'Akun Anda sedang dinonaktifkan oleh Administrator.',
            ], 403);
        }

        $roleLabel = $access['role'] ?? match ($user->email) {
            'nadia.putri@plant-ops.id' => 'Data Analyst',
            'admin@plant-ops.id' => 'Administrator',
            default => 'Executive',
        };
        $role = match ($roleLabel) {
            'Data Analyst' => 'analyst',
            'Administrator' => 'admin',
            default => 'executive',
        };
        $this->appendAudit("Login: {$user->name}", $user->name, "Masuk sebagai {$roleLabel}");

        return response()->json([
            'ok' => true,
            'user' => [
                'name' => $user->name,
                'email' => $user->email,
                'role' => $role,
            ],
        ]);
    }

    private function readJsonFile(string $path, array $default = []): array
    {
        if (! file_exists($path)) {
            return $default;
        }
        $data = json_decode((string) file_get_contents($path), true);

        return is_array($data) ? $data : $default;
    }

    private function writeJsonFile(string $path, array $data): void
    {
        $dir = dirname($path);
        if (! is_dir($dir)) {
            mkdir($dir, 0755, true);
        }
        file_put_contents($path, json_encode($data, JSON_PRETTY_PRINT));
    }

    private function userAccessMap(): array
    {
        return $this->readJsonFile(storage_path('app/user_access.json'), []);
    }

    private function appendAudit(string $title, string $actor, string $detail = ''): void
    {
        $path = storage_path('app/audit_log.json');
        $logs = $this->readJsonFile($path, []);
        array_unshift($logs, [
            'id' => 'aud-' . uniqid(),
            'title' => $title,
            'actor' => $actor,
            'detail' => $detail,
            'time' => now()->toIso8601String(),
        ]);
        $this->writeJsonFile($path, array_slice($logs, 0, 30));
    }

    public function health(): JsonResponse
    {
        return response()->json([
            'status' => 'ok',
            'service' => 'Manufacturing Insight Laravel API',
            'records' => ProductionRecord::count(),
            'etl_runs' => EtlRun::count(),
        ]);
    }

    public function records(Request $request): JsonResponse
    {
        $query = ProductionRecord::query();

        if ($plant = $request->query('plant')) {
            if ($plant !== 'Semua Plant') {
                $query->where('plant', $plant);
            }
        }
        if ($dept = $request->query('dept')) {
            if ($dept !== 'Semua Departemen') {
                $query->where('dept', $dept);
            }
        }
        if ($product = $request->query('product')) {
            if ($product !== 'Semua Product Line') {
                $query->where('product', $product);
            }
        }
        if ($shift = $request->query('shift')) {
            if ($shift !== 'Semua Shift') {
                $query->where('shift', $shift);
            }
        }

        $records = $query->orderBy('record_id')->get()->map(
            fn (ProductionRecord $r) => $r->toFrontendArray(),
        );

        return response()->json([
            'source' => 'laravel-database',
            'count' => $records->count(),
            'data' => $records,
        ]);
    }

    public function summary(): JsonResponse
    {
        $agg = ProductionRecord::selectRaw(
            'COUNT(*) as total_records,
             SUM(planned) as planned,
             SUM(actual) as actual,
             SUM(defect) as defect,
             SUM(good) as good,
             SUM(downtime) as downtime,
             SUM(cost) as cost,
             AVG(oee) as avg_oee',
        )->first();

        return response()->json([
            'source' => 'laravel-database',
            'summary' => $agg,
        ]);
    }

    private function snapshotPath(int $runId): string
    {
        return storage_path("app/etl_snapshots/run_{$runId}.json");
    }

    private function exportCurrentRecords(): array
    {
        return ProductionRecord::all()->map(fn (ProductionRecord $r) => $r->only([
            'record_id', 'date', 'plant', 'dept', 'machine', 'machine_type', 'product',
            'shift', 'planned', 'actual', 'defect', 'good', 'run', 'downtime', 'reason',
            'material', 'labor', 'energy', 'cost', 'unit_cost', 'oee',
        ]))->all();
    }

    private function saveSnapshot(int $runId): void
    {
        $dir = storage_path('app/etl_snapshots');
        if (! is_dir($dir)) {
            mkdir($dir, 0755, true);
        }
        $rows = $this->exportCurrentRecords();
        if (count($rows) > 0) {
            file_put_contents($this->snapshotPath($runId), json_encode($rows));
        }
    }

    private function restoreRows(array $rows): int
    {
        $now = now()->toDateTimeString();
        DB::table('production_records')->truncate();

        foreach (array_chunk($rows, 500) as $chunk) {
            $batch = array_map(fn ($r) => array_merge($r, [
                'created_at' => $now,
                'updated_at' => $now,
            ]), $chunk);
            ProductionRecord::insert($batch);
        }

        return ProductionRecord::count();
    }

    public function etlRuns(): JsonResponse
    {
        $runs = EtlRun::orderByDesc('id')->limit(20)->get()->map(function (EtlRun $r) {
            $hasSnapshot = file_exists($this->snapshotPath($r->id));
            $isBaseSeed = str_contains($r->source_file, 'manufacturing_production.csv');

            return array_merge($r->toArray(), [
                'can_restore' => $hasSnapshot || $isBaseSeed,
            ]);
        });

        return response()->json([
            'data' => $runs,
        ]);
    }

    public function runEtl(Request $request): JsonResponse
    {
        $backupPath = storage_path('app/etl_backup.json');
        $existing = $this->exportCurrentRecords();
        if (count($existing) > 0) {
            file_put_contents($backupPath, json_encode($existing));
        }

        if ($request->hasFile('file')) {
            $file = $request->file('file');
            $origName = strtolower($file->getClientOriginalName());
            $path = $file->getRealPath();
            $tempCsv = null;

            if (str_ends_with($origName, '.pbix') || str_ends_with($origName, '.zip')) {
                $tempCsv = storage_path('app/pbix_import_' . uniqid() . '.csv');
                $script = base_path('scripts/pbix_to_csv.py');
                $cmd = 'python ' . escapeshellarg($script) . ' ' . escapeshellarg($path) . ' ' . escapeshellarg($tempCsv) . ' 2>&1';
                exec($cmd, $out, $code);
                if ($code !== 0 || ! file_exists($tempCsv)) {
                    @unlink($tempCsv);
                    return response()->json([
                        'status' => 'error',
                        'message' => 'Gagal mengekstrak file Power BI (.pbix/.zip): ' . implode(' ', $out),
                    ], 422);
                }
                $path = $tempCsv;
            }

            $handle = fopen($path, 'r');
            $headers = $handle ? fgetcsv($handle) : false;

            if (! is_array($headers)) {
                if ($handle) {
                    fclose($handle);
            if ($tempCsv) {
                @unlink($tempCsv);
            }
                }
                if ($tempCsv) {
                    @unlink($tempCsv);
                }
                return response()->json(['status' => 'error', 'message' => 'File CSV tidak valid atau kosong.'], 422);
            }

            $idx = array_flip(array_map('trim', $headers));
            $col = function (array $names) use ($idx): ?int {
                foreach ($names as $n) {
                    if (isset($idx[$n])) {
                        return $idx[$n];
                    }
                }
                return null;
            };

            $idIdx = $col(['Record_ID', 'id']);
            $plannedIdx = $col(['Planned_Production_Qty', 'planned']);
            $actualIdx = $col(['Actual_Production_Qty', 'actual']);
            if ($idIdx === null || $plannedIdx === null || $actualIdx === null) {
                fclose($handle);
            if ($tempCsv) {
                @unlink($tempCsv);
            }
                return response()->json([
                    'status' => 'error',
                    'message' => 'Format kolom CSV tidak dikenali. Pastikan kolom Record_ID/id, Planned, dan Actual tersedia.',
                ], 422);
            }

            $dateIdx = $col(['Date', 'date']);
            $plantIdx = $col(['Plant_Location', 'plant']);
            $deptIdx = $col(['Department', 'dept']);
            $machineIdx = $col(['Machine_ID', 'machine']);
            $machineTypeIdx = $col(['Machine_Type', 'machineType']);
            $productIdx = $col(['Product_Line', 'product']);
            $shiftIdx = $col(['Shift', 'shift']);
            $defectIdx = $col(['Defective_Qty', 'defect']);
            $goodIdx = $col(['Good_Production_Qty', 'good']);
            $runIdx = $col(['Actual_Run_Time_Hours', 'run']);
            $downtimeIdx = $col(['Downtime_Hours', 'downtime']);
            $reasonIdx = $col(['Downtime_Reason', 'reason']);
            $materialIdx = $col(['Material_Cost_USD', 'material']);
            $laborIdx = $col(['Labor_Cost_USD', 'labor']);
            $energyIdx = $col(['Energy_Cost_USD', 'energy']);
            $costIdx = $col(['Total_Production_Cost_USD', 'cost']);
            $unitCostIdx = $col(['Unit_Production_Cost_USD', 'unitCost']);
            $oeeIdx = $col(['OEE_Percentage', 'oee']);

            $now = now()->toDateTimeString();
            $batch = [];
            $total = 0;

            DB::table('production_records')->truncate();

            while (($row = fgetcsv($handle)) !== false) {
                $recId = trim($row[$idIdx] ?? '');
                if ($recId === '') {
                    continue;
                }
                $total++;
                $rawShift = $shiftIdx !== null ? trim($row[$shiftIdx] ?? '') : '';
                $shift = preg_match('/Shift\s+[A-C]/i', $rawShift, $m) ? $m[0] : ($rawShift ?: 'Shift A');
                $reason = ($reasonIdx !== null ? trim($row[$reasonIdx] ?? '') : '') ?: '—';

                $batch[] = [
                    'record_id' => $recId,
                    'date' => $dateIdx !== null ? trim($row[$dateIdx] ?? '2024-01-01') : '2024-01-01',
                    'plant' => $plantIdx !== null ? trim($row[$plantIdx] ?? 'Plant Alpha') : 'Plant Alpha',
                    'dept' => $deptIdx !== null ? trim($row[$deptIdx] ?? 'Machining') : 'Machining',
                    'machine' => $machineIdx !== null ? trim($row[$machineIdx] ?? 'CNC-101') : 'CNC-101',
                    'machine_type' => $machineTypeIdx !== null ? trim($row[$machineTypeIdx] ?? 'Machine') : 'Machine',
                    'product' => $productIdx !== null ? trim($row[$productIdx] ?? 'General') : 'General',
                    'shift' => $shift,
                    'planned' => (int) ($row[$plannedIdx] ?? 0),
                    'actual' => (int) ($row[$actualIdx] ?? 0),
                    'defect' => $defectIdx !== null ? (int) ($row[$defectIdx] ?? 0) : 0,
                    'good' => $goodIdx !== null ? (int) ($row[$goodIdx] ?? 0) : 0,
                    'run' => $runIdx !== null ? (float) ($row[$runIdx] ?? 0) : 0,
                    'downtime' => $downtimeIdx !== null ? (float) ($row[$downtimeIdx] ?? 0) : 0,
                    'reason' => $reason,
                    'material' => $materialIdx !== null ? (float) ($row[$materialIdx] ?? 0) : 0,
                    'labor' => $laborIdx !== null ? (float) ($row[$laborIdx] ?? 0) : 0,
                    'energy' => $energyIdx !== null ? (float) ($row[$energyIdx] ?? 0) : 0,
                    'cost' => $costIdx !== null ? (float) ($row[$costIdx] ?? 0) : 0,
                    'unit_cost' => $unitCostIdx !== null ? (float) ($row[$unitCostIdx] ?? 0) : 0,
                    'oee' => $oeeIdx !== null ? (float) ($row[$oeeIdx] ?? 0) : 0,
                    'created_at' => $now,
                    'updated_at' => $now,
                ];

                if (count($batch) >= 500) {
                    ProductionRecord::insert($batch);
                    $batch = [];
                }
            }

            if (count($batch) > 0) {
                ProductionRecord::insert($batch);
            }
            fclose($handle);
            if ($tempCsv) {
                @unlink($tempCsv);
            }

            $run = EtlRun::create([
                'source_file' => $file->getClientOriginalName(),
                'total_rows' => $total,
                'loaded_rows' => $total,
                'failed_rows' => 0,
                'status' => 'success',
                'notes' => 'Uploaded via ETL Management and loaded into database.',
            ]);
            $this->saveSnapshot($run->id);

            return response()->json([
                'status' => 'success',
                'message' => "File {$file->getClientOriginalName()} ({$total} record) berhasil dimuat ke database.",
                'records' => ProductionRecord::count(),
                'latest_run' => $run,
            ]);
        }

        Artisan::call('db:seed', ['--class' => 'ProductionRecordSeeder', '--force' => true]);
        $latest = EtlRun::orderByDesc('id')->first();
        if ($latest) {
            $this->saveSnapshot($latest->id);
        }

        return response()->json([
            'status' => 'success',
            'message' => 'ETL pipeline selesai dijalankan dari dataset bawaan server.',
            'records' => ProductionRecord::count(),
            'latest_run' => $latest,
        ]);
    }

    public function rollbackEtl(): JsonResponse
    {
        $backupPath = storage_path('app/etl_backup.json');
        if (! file_exists($backupPath)) {
            Artisan::call('db:seed', ['--class' => 'ProductionRecordSeeder', '--force' => true]);
            $count = ProductionRecord::count();

            return response()->json([
                'status' => 'success',
                'message' => "Dikembalikan ke dataset bawaan server ({$count} record).",
                'records' => $count,
            ]);
        }

        $rows = json_decode((string) file_get_contents($backupPath), true);
        if (! is_array($rows) || count($rows) === 0) {
            return response()->json(['status' => 'error', 'message' => 'Backup data sebelumnya kosong.'], 422);
        }

        $beforeRows = $this->exportCurrentRecords();
        $count = $this->restoreRows($rows);
        if (count($beforeRows) > 0) {
            file_put_contents($backupPath, json_encode($beforeRows));
        }

        $run = EtlRun::create([
            'source_file' => 'Rollback (Data Sebelumnya)',
            'total_rows' => $count,
            'loaded_rows' => $count,
            'failed_rows' => 0,
            'status' => 'success',
            'notes' => 'Restored previous dataset from backup.',
        ]);
        $this->saveSnapshot($run->id);

        return response()->json([
            'status' => 'success',
            'message' => "Berhasil mengembalikan {$count} record ke data sebelumnya.",
            'records' => $count,
        ]);
    }

    public function restoreEtlRun(int $id): JsonResponse
    {
        $target = EtlRun::findOrFail($id);
        $snapshot = $this->snapshotPath($target->id);
        $isBaseSeed = str_contains($target->source_file, 'manufacturing_production.csv');

        if (! file_exists($snapshot) && ! $isBaseSeed) {
            return response()->json([
                'status' => 'error',
                'message' => 'Snapshot data untuk riwayat ini tidak tersedia.',
            ], 422);
        }

        $beforeRows = $this->exportCurrentRecords();
        if (count($beforeRows) > 0) {
            file_put_contents(storage_path('app/etl_backup.json'), json_encode($beforeRows));
        }

        if (file_exists($snapshot)) {
            $rows = json_decode((string) file_get_contents($snapshot), true);
            if (! is_array($rows) || count($rows) === 0) {
                return response()->json(['status' => 'error', 'message' => 'File snapshot rusak atau kosong.'], 422);
            }
            $count = $this->restoreRows($rows);
        } else {
            Artisan::call('db:seed', ['--class' => 'ProductionRecordSeeder', '--force' => true]);
            $count = ProductionRecord::count();
        }

        $runLabel = 'ETL-' . str_pad((string) $target->id, 3, '0', STR_PAD_LEFT);
        $run = EtlRun::create([
            'source_file' => "Restore {$runLabel} ({$target->source_file})",
            'total_rows' => $count,
            'loaded_rows' => $count,
            'failed_rows' => 0,
            'status' => 'success',
            'notes' => "Restored dataset from {$runLabel}.",
        ]);
        $this->saveSnapshot($run->id);

        return response()->json([
            'status' => 'success',
            'message' => "Berhasil memulihkan {$count} record dari {$runLabel}.",
            'records' => $count,
            'latest_run' => $run,
        ]);
    }

    public function users(): JsonResponse
    {
        $accessMap = $this->userAccessMap();
        $list = User::orderBy('id')->get()->map(function (User $u) use ($accessMap) {
            $saved = $accessMap[$u->email] ?? [];
            $role = $saved['role'] ?? match ($u->email) {
                'nadia.putri@plant-ops.id' => 'Data Analyst',
                'admin@plant-ops.id' => 'Administrator',
                default => 'Executive',
            };

            return [
                'id' => $u->id,
                'name' => $u->name,
                'email' => $u->email,
                'role' => $role,
                'status' => $saved['status'] ?? 'Aktif',
            ];
        });

        return response()->json(['data' => $list]);
    }

    public function storeUser(Request $request): JsonResponse
    {
        $name = trim((string) $request->input('name', ''));
        $email = trim((string) $request->input('email', ''));
        $password = (string) $request->input('password', 'demo1234');
        $role = (string) $request->input('role', 'Executive');

        if ($name === '' || $email === '') {
            return response()->json(['message' => 'Nama dan email wajib diisi.'], 422);
        }

        $user = User::updateOrCreate(
            ['email' => $email],
            ['name' => $name, 'password' => Hash::make($password ?: 'demo1234')],
        );

        $accessMap = $this->userAccessMap();
        $accessMap[$user->email] = ['role' => $role, 'status' => 'Aktif'];
        $this->writeJsonFile(storage_path('app/user_access.json'), $accessMap);
        $this->appendAudit("Buat pengguna: {$user->name}", 'System Admin', "Email {$user->email} · Peran {$role}");

        return response()->json([
            'ok' => true,
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $role,
                'status' => 'Aktif',
            ],
        ], 201);
    }

    public function updateUser(Request $request, int $id): JsonResponse
    {
        $user = User::findOrFail($id);
        $role = (string) $request->input('role', 'Executive');
        $status = (string) $request->input('status', 'Aktif');

        if ($user->email === 'admin@plant-ops.id' && ($role !== 'Administrator' || $status !== 'Aktif')) {
            return response()->json([
                'ok' => false,
                'message' => 'Akses Administrator utama tidak dapat diubah atau dinonaktifkan.',
            ], 422);
        }

        $accessMap = $this->userAccessMap();
        $accessMap[$user->email] = ['role' => $role, 'status' => $status];
        $this->writeJsonFile(storage_path('app/user_access.json'), $accessMap);
        $this->appendAudit("Ubah akses: {$user->name}", 'System Admin', "Peran {$role} · Status {$status}");

        return response()->json([
            'ok' => true,
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $role,
                'status' => $status,
            ],
        ]);
    }

    public function adminConfig(): JsonResponse
    {
        $config = $this->readJsonFile(storage_path('app/admin_config.json'), []);

        return response()->json(['data' => $config]);
    }

    public function saveAdminConfig(Request $request): JsonResponse
    {
        $path = storage_path('app/admin_config.json');
        $config = $this->readJsonFile($path, []);

        if ($request->has('perms')) {
            $config['perms'] = $request->input('perms');
            $this->appendAudit('Perbarui Matriks Peran & Izin', 'System Admin', 'Konfigurasi izin modul diperbarui');
        }
        if ($request->has('sysSettings')) {
            $config['sysSettings'] = $request->input('sysSettings');
            $this->appendAudit('Perbarui Pengaturan Sistem', 'System Admin', json_encode($config['sysSettings']));
        }

        $this->writeJsonFile($path, $config);

        return response()->json(['ok' => true, 'data' => $config]);
    }

    public function adminActivity(): JsonResponse
    {
        $audits = $this->readJsonFile(storage_path('app/audit_log.json'), []);
        $etlLogs = EtlRun::orderByDesc('id')->limit(10)->get()->map(fn (EtlRun $r) => [
            'id' => 'etl-' . $r->id,
            'title' => "ETL Run: {$r->source_file}",
            'actor' => 'ETL Pipeline',
            'detail' => "{$r->loaded_rows} record dimuat · Status: {$r->status}",
            'time' => $r->created_at?->toIso8601String() ?? now()->toIso8601String(),
        ])->all();

        $merged = array_merge($audits, $etlLogs);
        usort($merged, fn ($a, $b) => strcmp($b['time'] ?? '', $a['time'] ?? ''));

        return response()->json(['data' => array_slice($merged, 0, 20)]);
    }
}
