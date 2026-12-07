<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('production_records', function (Blueprint $table) {
            $table->id();
            $table->string('record_id')->unique();
            $table->date('date')->index();
            $table->string('plant')->index();
            $table->string('dept')->index();
            $table->string('machine')->index();
            $table->string('machine_type');
            $table->string('product')->index();
            $table->string('shift')->index();
            $table->integer('planned');
            $table->integer('actual');
            $table->integer('defect');
            $table->integer('good');
            $table->decimal('run', 8, 2);
            $table->decimal('downtime', 8, 2);
            $table->string('reason')->default('—');
            $table->decimal('material', 12, 2);
            $table->decimal('labor', 12, 2);
            $table->decimal('energy', 12, 2);
            $table->decimal('cost', 12, 2);
            $table->decimal('unit_cost', 10, 2);
            $table->decimal('oee', 6, 2);
            $table->timestamps();
        });

        Schema::create('etl_runs', function (Blueprint $table) {
            $table->id();
            $table->string('source_file');
            $table->integer('total_rows')->default(0);
            $table->integer('loaded_rows')->default(0);
            $table->integer('failed_rows')->default(0);
            $table->string('status')->default('success');
            $table->text('notes')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('etl_runs');
        Schema::dropIfExists('production_records');
    }
};
