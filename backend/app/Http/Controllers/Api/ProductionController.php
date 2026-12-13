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

        $role = match ($user->email) {
            'nadia.putri@plant-ops.id' => 'analyst',
            'admin@plant-ops.id' => 'admin',
            default => 'executive',
        };

        return response()->json([
            'ok' => true,
            'user' => [
                'name' => $user->name,
                'email' => $user->email,
                'role' => $role,
            ],
        ]);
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

    public function etlRuns(): JsonResponse
    {
        return response()->json([
            'data' => EtlRun::orderByDesc('id')->limit(20)->get(),
        ]);
    }

    public function runEtl(Request $request): JsonResponse
    {
        $backupPath = storage_path('app/etl_backup.json');
        $existing = ProductionRecord::all()->map(fn (ProductionRecord $r) => $r->only([
            'record_id', 'date', 'plant', 'dept', 'machine', 'machine_type', 'product',
            'shift', 'planned', 'actual', 'defect', 'good', 'run', 'downtime', 'reason',
            'material', 'labor', 'energy', 'cost', 'unit_cost', 'oee',
        ]))->all();
        if (count($existing) > 0) {
            file_put_contents($backupPath, json_encode($existing));
        }

        if ($request->hasFile('file')) {
            $file = $request->file('file');
            $path = $file->getRealPath();
            $handle = fopen($path, 'r');
            $headers = $handle ? fgetcsv($handle) : false;

            if (! is_array($headers)) {
                return response()->json(['status' => 'error', 'message' => 'File CSV tidak valid atau kosong.'], 422);
            }

            $idx = array_flip(array_map('trim', $headers));
            $required = ['Record_ID', 'Date', 'Plant_Location', 'Department', 'Machine_ID', 'Planned_Production_Qty', 'Actual_Production_Qty'];
            foreach ($required as $col) {
                if (! isset($idx[$col])) {
                    fclose($handle);
                    return response()->json([
                        'status' => 'error',
                        'message' => "Kolom wajib '{$col}' tidak ditemukan pada file CSV.",
                    ], 422);
                }
            }

            $now = now()->toDateTimeString();
            $batch = [];
            $total = 0;

            DB::table('production_records')->truncate();

            while (($row = fgetcsv($handle)) !== false) {
                if (count($row) < 7 || empty(trim($row[$idx['Record_ID']] ?? ''))) {
                    continue;
                }
                $total++;
                $rawShift = trim($row[$idx['Shift'] ?? -1] ?? '');
                $shift = preg_match('/Shift\s+[A-C]/i', $rawShift, $m) ? $m[0] : ($rawShift ?: 'Shift A');
                $reason = trim($row[$idx['Downtime_Reason'] ?? -1] ?? '') ?: '—';

                $batch[] = [
                    'record_id' => trim($row[$idx['Record_ID']]),
                    'date' => trim($row[$idx['Date']] ?? '2024-01-01'),
                    'plant' => trim($row[$idx['Plant_Location']] ?? 'Plant Alpha'),
                    'dept' => trim($row[$idx['Department']] ?? 'Machining'),
                    'machine' => trim($row[$idx['Machine_ID']] ?? 'CNC-101'),
                    'machine_type' => trim($row[$idx['Machine_Type'] ?? -1] ?? 'Machine'),
                    'product' => trim($row[$idx['Product_Line'] ?? -1] ?? 'General'),
                    'shift' => $shift,
                    'planned' => (int) ($row[$idx['Planned_Production_Qty']] ?? 0),
                    'actual' => (int) ($row[$idx['Actual_Production_Qty']] ?? 0),
                    'defect' => (int) ($row[$idx['Defective_Qty'] ?? -1] ?? 0),
                    'good' => (int) ($row[$idx['Good_Production_Qty'] ?? -1] ?? 0),
                    'run' => (float) ($row[$idx['Actual_Run_Time_Hours'] ?? -1] ?? 0),
                    'downtime' => (float) ($row[$idx['Downtime_Hours'] ?? -1] ?? 0),
                    'reason' => $reason,
                    'material' => (float) ($row[$idx['Material_Cost_USD'] ?? -1] ?? 0),
                    'labor' => (float) ($row[$idx['Labor_Cost_USD'] ?? -1] ?? 0),
                    'energy' => (float) ($row[$idx['Energy_Cost_USD'] ?? -1] ?? 0),
                    'cost' => (float) ($row[$idx['Total_Production_Cost_USD'] ?? -1] ?? 0),
                    'unit_cost' => (float) ($row[$idx['Unit_Production_Cost_USD'] ?? -1] ?? 0),
                    'oee' => (float) ($row[$idx['OEE_Percentage'] ?? -1] ?? 0),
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

            $run = EtlRun::create([
                'source_file' => $file->getClientOriginalName(),
                'total_rows' => $total,
                'loaded_rows' => $total,
                'failed_rows' => 0,
                'status' => 'success',
                'notes' => 'Uploaded via ETL Management and loaded into database.',
            ]);

            return response()->json([
                'status' => 'success',
                'message' => "File {$file->getClientOriginalName()} ({$total} record) berhasil dimuat ke database.",
                'records' => ProductionRecord::count(),
                'latest_run' => $run,
            ]);
        }

        Artisan::call('db:seed', ['--class' => 'ProductionRecordSeeder', '--force' => true]);

        return response()->json([
            'status' => 'success',
            'message' => 'ETL pipeline selesai dijalankan dari dataset bawaan server.',
            'records' => ProductionRecord::count(),
            'latest_run' => EtlRun::orderByDesc('id')->first(),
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

        $now = now()->toDateTimeString();
        DB::table('production_records')->truncate();

        foreach (array_chunk($rows, 500) as $chunk) {
            $batch = array_map(fn ($r) => array_merge($r, [
                'created_at' => $now,
                'updated_at' => $now,
            ]), $chunk);
            ProductionRecord::insert($batch);
        }

        $count = ProductionRecord::count();
        EtlRun::create([
            'source_file' => 'Rollback (Data Sebelumnya)',
            'total_rows' => $count,
            'loaded_rows' => $count,
            'failed_rows' => 0,
            'status' => 'success',
            'notes' => 'Restored previous dataset from backup.',
        ]);

        return response()->json([
            'status' => 'success',
            'message' => "Berhasil mengembalikan {$count} record ke data sebelumnya.",
            'records' => $count,
        ]);
    }

    public function users(): JsonResponse
    {
        $list = User::orderBy('id')->get()->map(function (User $u) {
            $role = match ($u->email) {
                'nadia.putri@plant-ops.id' => 'Data Analyst',
                'admin@plant-ops.id' => 'Administrator',
                default => 'Executive',
            };

            return [
                'id' => $u->id,
                'name' => $u->name,
                'email' => $u->email,
                'role' => $role,
                'status' => 'Aktif',
            ];
        });

        return response()->json(['data' => $list]);
    }

    public function storeUser(Request $request): JsonResponse
    {
        $name = trim((string) $request->input('name', ''));
        $email = trim((string) $request->input('email', ''));
        $password = (string) $request->input('password', 'demo1234');

        if ($name === '' || $email === '') {
            return response()->json(['message' => 'Nama dan email wajib diisi.'], 422);
        }

        $user = User::updateOrCreate(
            ['email' => $email],
            ['name' => $name, 'password' => Hash::make($password ?: 'demo1234')],
        );

        return response()->json([
            'ok' => true,
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => (string) $request->input('role', 'Executive'),
                'status' => 'Aktif',
            ],
        ], 201);
    }
}
