<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class EtlRun extends Model
{
    protected $fillable = [
        'source_file',
        'total_rows',
        'loaded_rows',
        'failed_rows',
        'status',
        'notes',
    ];
}
