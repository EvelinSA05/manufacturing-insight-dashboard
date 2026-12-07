<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProductionRecord extends Model
{
    protected $fillable = [
        'record_id',
        'date',
        'plant',
        'dept',
        'machine',
        'machine_type',
        'product',
        'shift',
        'planned',
        'actual',
        'defect',
        'good',
        'run',
        'downtime',
        'reason',
        'material',
        'labor',
        'energy',
        'cost',
        'unit_cost',
        'oee',
    ];

    protected $casts = [
        'planned' => 'integer',
        'actual' => 'integer',
        'defect' => 'integer',
        'good' => 'integer',
        'run' => 'float',
        'downtime' => 'float',
        'material' => 'float',
        'labor' => 'float',
        'energy' => 'float',
        'cost' => 'float',
        'unit_cost' => 'float',
        'oee' => 'float',
    ];

    public function toFrontendArray(): array
    {
        return [
            'id' => $this->record_id,
            'date' => $this->date,
            'plant' => $this->plant,
            'dept' => $this->dept,
            'machine' => $this->machine,
            'machineType' => $this->machine_type,
            'product' => $this->product,
            'shift' => $this->shift,
            'planned' => $this->planned,
            'actual' => $this->actual,
            'defect' => $this->defect,
            'good' => $this->good,
            'run' => $this->run,
            'downtime' => $this->downtime,
            'reason' => $this->reason,
            'material' => $this->material,
            'labor' => $this->labor,
            'energy' => $this->energy,
            'cost' => $this->cost,
            'unitCost' => $this->unit_cost,
            'oee' => $this->oee,
        ];
    }
}
