<?php

namespace Database\Seeders;

use App\Models\EtlRun;
use App\Models\ProductionRecord;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ProductionRecordSeeder extends Seeder
{
    public function run(): void
    {
        $path = database_path('data/manufacturing_production.csv');
        if (! file_exists($path)) {
            $this->command?->warn("CSV not found at {$path}");

            return;
        }

        $handle = fopen($path, 'r');
        $headers = fgetcsv($handle);
        $idx = array_flip(array_map('trim', $headers));

        $now = now()->toDateTimeString();
        $batch = [];
        $total = 0;

        DB::table('production_records')->truncate();

        while (($row = fgetcsv($handle)) !== false) {
            if (count($row) < 27) {
                continue;
            }
            $total++;

            $rawShift = trim($row[$idx['Shift']] ?? '');
            $shift = preg_match('/Shift\s+[A-C]/i', $rawShift, $m) ? $m[0] : ($rawShift ?: 'Shift A');
            $reason = trim($row[$idx['Downtime_Reason']] ?? '') ?: '—';

            $batch[] = [
                'record_id' => $row[$idx['Record_ID']],
                'date' => $row[$idx['Date']],
                'plant' => $row[$idx['Plant_Location']],
                'dept' => $row[$idx['Department']],
                'machine' => $row[$idx['Machine_ID']],
                'machine_type' => $row[$idx['Machine_Type']],
                'product' => $row[$idx['Product_Line']],
                'shift' => $shift,
                'planned' => (int) ($row[$idx['Planned_Production_Qty']] ?? 0),
                'actual' => (int) ($row[$idx['Actual_Production_Qty']] ?? 0),
                'defect' => (int) ($row[$idx['Defective_Qty']] ?? 0),
                'good' => (int) ($row[$idx['Good_Production_Qty']] ?? 0),
                'run' => (float) ($row[$idx['Actual_Run_Time_Hours']] ?? 0),
                'downtime' => (float) ($row[$idx['Downtime_Hours']] ?? 0),
                'reason' => $reason,
                'material' => (float) ($row[$idx['Material_Cost_USD']] ?? 0),
                'labor' => (float) ($row[$idx['Labor_Cost_USD']] ?? 0),
                'energy' => (float) ($row[$idx['Energy_Cost_USD']] ?? 0),
                'cost' => (float) ($row[$idx['Total_Production_Cost_USD']] ?? 0),
                'unit_cost' => (float) ($row[$idx['Unit_Production_Cost_USD']] ?? 0),
                'oee' => (float) ($row[$idx['OEE_Percentage']] ?? 0),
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

        EtlRun::create([
            'source_file' => 'manufacturing_production.csv (Power BI Cleaned)',
            'total_rows' => $total,
            'loaded_rows' => $total,
            'failed_rows' => 0,
            'status' => 'success',
            'notes' => 'Initial ETL load from Power BI cleaned CSV into database.',
        ]);
    }
}
