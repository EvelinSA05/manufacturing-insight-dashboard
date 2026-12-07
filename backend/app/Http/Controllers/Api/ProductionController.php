<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\EtlRun;
use App\Models\ProductionRecord;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Artisan;

class ProductionController extends Controller
{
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
}
