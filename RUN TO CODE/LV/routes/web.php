<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/

use App\Http\Controllers\studentController;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/student', [studentController::class, 'index'])->name('student.index')->middleware('auth');
Route::get('/student/create', [studentController::class, 'create'])->name('student.create');
Route::post('/student', [studentController::class, 'store'])->name('student.store'); // Use POST method for storing data
Route::get('/student/{id}', [studentController::class, 'show'])->name('student.show')->middleware('auth');
Route::delete('/student/{id}', [studentController::class, 'destroy'])->name('student.destroy')->middleware('auth');

Auth::routes(
    [
        'register' =>false
    ]
);

Route::get('/home', [App\Http\Controllers\HomeController::class, 'index'])->name('home');
