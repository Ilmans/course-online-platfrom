<?php

use App\Http\Controllers\CourseController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\setLocale;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('/', [HomeController::class,'index'] )->name('home');

Route::get('/course/{course:slug}', [CourseController::class,'show'] )->name('course.show');
Route::get('/courses/search', [CourseController::class,'search'] )->name('courses.search')->middleware('filter');

// locale
Route::post('/locale', setLocale::class)->name('locale');