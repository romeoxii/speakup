<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\ConcernController;
use App\Http\Controllers\HrConcernController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/ping', fn() => ['message' => 'pong']);

Route::post('/login', [AuthController::class, 'login'])->middleware('throttle:5,1');

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', [AuthController::class, 'user']);
    Route::post('/logout', [AuthController::class, 'logout']);

    Route::get('/concerns', [ConcernController::class, 'index']);
    Route::post('/concerns', [ConcernController::class, 'store'])->middleware('throttle:10,1');
    Route::get('/concerns/{concern}', [ConcernController::class, 'show']);

    Route::middleware('hr')->prefix('hr')->group(function () {
        Route::get('/concerns', [HrConcernController::class, 'index']);
        Route::get('/stats', [HrConcernController::class, 'stats']);
        Route::patch('/concerns/{concern}/status', [HrConcernController::class, 'updateStatus']);
    });
});
