<?php

use App\Http\Controllers\Api\ProductionController;
use Illuminate\Support\Facades\Route;

Route::post('/login', [ProductionController::class, 'login']);
Route::get('/health', [ProductionController::class, 'health']);
Route::get('/records', [ProductionController::class, 'records']);
Route::get('/summary', [ProductionController::class, 'summary']);
Route::get('/etl/runs', [ProductionController::class, 'etlRuns']);
Route::post('/etl/run', [ProductionController::class, 'runEtl']);
Route::post('/etl/rollback', [ProductionController::class, 'rollbackEtl']);
Route::post('/etl/runs/{id}/restore', [ProductionController::class, 'restoreEtlRun']);
Route::get('/users', [ProductionController::class, 'users']);
Route::post('/users', [ProductionController::class, 'storeUser']);
Route::put('/users/{id}', [ProductionController::class, 'updateUser']);
Route::get('/admin/config', [ProductionController::class, 'adminConfig']);
Route::post('/admin/config', [ProductionController::class, 'saveAdminConfig']);
Route::get('/admin/activity', [ProductionController::class, 'adminActivity']);
