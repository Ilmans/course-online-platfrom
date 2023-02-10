<?php

use App\Http\Controllers\Admin\AdminCategoryController;
use App\Http\Controllers\Admin\AdminController;
use App\Http\Controllers\Admin\AdminCourseController;
use Illuminate\Support\Facades\Route;


Route::middleware(['auth','admin'])->group(function(){
    Route::get('/', [AdminController::class,'index'] )->name('admin.dashboard');

   Route::get('/categories', [AdminCategoryController::class,'index'] )->name('admin.courses.categories');
   Route::post('/categories', [AdminCategoryController::class,'store'] )->name('admin.courses.categories.store');
   Route::delete('/categories/{id}', [AdminCategoryController::class,'destroy'] )->name('admin.courses.categories.destroy');

   Route::get('/courses', [AdminCourseController::class,'index'] )->name('admin.courses');
   Route::get('/course/review/{course:slug}', [AdminCourseController::class,'review'] )->name('admin.course.review');
   Route::put('/course/{course:id}/set/{status}', [AdminCourseController::class,'set'] )->name('admin.course.set');
})
?>