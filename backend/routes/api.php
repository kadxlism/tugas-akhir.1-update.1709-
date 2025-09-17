<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Admin\UserController;
use App\Exports\TasksExport;
use Maatwebsite\Excel\Facades\Excel;
use App\Imports\TasksImport;


Route::prefix('auth')->group(function () {
    Route::post('login', [AuthController::class, 'login']);
    Route::post('register', [AuthController::class, 'register']);
    Route::get('me', [AuthController::class, 'me'])->middleware('auth:sanctum');
    Route::post('logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');
});

Route::middleware('auth:sanctum')->prefix('admin')->group(function () {
    Route::get('users', [UserController::class, 'index']);
    Route::post('users', [UserController::class, 'store']);
    Route::put('users/{user}', [UserController::class, 'update']);
    Route::delete('users/{user}', [UserController::class, 'destroy']);
});

Route::get('/tasks/export', function () {
    return Excel::download(new TasksExport, 'tasks.xlsx');
});


Route::post('/tasks/import', function (Illuminate\Http\Request $request) {
    $file = $request->file('file');
    Excel::import(new TasksImport, $file);
    return response()->json(['message' => 'Tasks imported successfully']);
});

Route::get('/export', function () {
    return Excel::download(new TasksExport, 'tasks.xlsx');
});
