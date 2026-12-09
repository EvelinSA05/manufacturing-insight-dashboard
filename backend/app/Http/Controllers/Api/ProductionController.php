<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\EtlRun;
use App\Models\ProductionRecord;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Artisan;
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

    public function runEtl(): JsonResponse
    {
        Artisan::call('db:seed', ['--class' => 'ProductionRecordSeeder', '--force' => true]);

        return response()->json([
            'status' => 'success',
            'message' => 'ETL pipeline selesai dijalankan oleh Laravel.',
            'records' => ProductionRecord::count(),
            'latest_run' => EtlRun::orderByDesc('id')->first(),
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
