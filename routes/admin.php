<?php

use App\Http\Controllers\Admin\AdminCategoryController;
use App\Http\Controllers\Admin\AdminController;
use App\Http\Controllers\Admin\AdminCourseController;
use App\Http\Controllers\Admin\ReviewController;
use App\Http\Controllers\Admin\SettingController;
use App\Http\Controllers\Admin\TransactionController;
use App\Http\Controllers\Admin\UserController;
use Illuminate\Support\Facades\Route;


Route::middleware(['auth','admin'])->group(function(){
    Route::get('/', [AdminController::class,'index'] )->name('admin.dashboard');

   Route::get('/categories', [AdminCategoryController::class,'index'] )->name('admin.courses.categories');
   Route::post('/categories', [AdminCategoryController::class,'store'] )->name('admin.courses.categories.store');
   Route::delete('/categories/{id}', [AdminCategoryController::class,'destroy'] )->name('admin.courses.categories.destroy');

   Route::get('/courses', [AdminCourseController::class,'index'] )->name('admin.courses');
   Route::get('/course/review/{course:slug}', [AdminCourseController::class,'review'] )->name('admin.course.review');
   Route::put('/course/{course:id}/set/{status}', [AdminCourseController::class,'set'] )->name('admin.course.set');

   Route::get('/transactions', [TransactionController::class,'index'] )->name('admin.transactions');
   Route::put('/transactions/{id}/set/{status}', [TransactionController::class,'setStatus'] )->name('admin.transaction.set');
   Route::delete('/transactions/{id}', [TransactionController::class,'destroy'] )->name('admin.transaction.destroy');

   //review
    Route::get('/reviews', [ReviewController::class,'index'] )->name('admin.reviews');
    Route::put('/reviews/{review:id}/update', [ReviewController::class,'update'] )->name('admin.review.update');
    Route::delete('/reviews/{review:id}/delete', [ReviewController::class,'destroy'] )->name('admin.review.destroy');

   // user 
   Route::get('/users', [UserController::class,'index'] )->name('admin.users');
   Route::get('/user/{user:id}/edit', [UserController::class,'edit'] )->name('admin.user.edit');
    Route::put('/user/{user:id}/update', [UserController::class,'update'] )->name('admin.user.update');
    Route::delete('/user/{user:id}/delete', [UserController::class,'destroy'] )->name('admin.user.destroy');
   Route::get('/login_as/{user:id}', [UserController::class,'login_as'] )->name('admin.user.login_as');


   //settings
    Route::get('/settings', [SettingController::class,'index'] )->name('admin.settings');
    Route::post('/settings',[SettingController::class,'update'])->name('admin.settings.update');
})
?>