<?php
/**
 * Copyright (c) 2023, [Ilman Sunanuddin]
 * [Ilman Sunanuddin] [ilmansunannudin2@gmail.com] [6282298859671]
 * All rights reserved.
 *
 * This source code is licensed under the [MIT] license found in the
 * LICENSE file in the root directory of this source tree.
 */

use App\Http\Controllers\Admin\AdminCategoryController;
use App\Http\Controllers\Admin\AdminController;
use App\Http\Controllers\Admin\AdminCourseController;
use App\Http\Controllers\Admin\AjaxController;
use App\Http\Controllers\Admin\DiscountController;
use App\Http\Controllers\Admin\ManageEnrollmentsController;
use App\Http\Controllers\Admin\PageController;
use App\Http\Controllers\Admin\PaymentSettingsController;
use App\Http\Controllers\Admin\PayoutController;
use App\Http\Controllers\Admin\ReviewController;
use App\Http\Controllers\Admin\SettingController;
use App\Http\Controllers\Admin\TransactionController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Auth\LoginAdminController;
use Illuminate\Support\Facades\Route;


Route::get('/login',[LoginAdminController::class,'showLoginForm'])->name('admin.login');
Route::post('/login',[LoginAdminController::class,'login'])->name('admin.login.action');
Route::middleware(['auth','demo','admin'])->group(function(){
    Route::get('/', [AdminController::class,'index'] )->name('admin.dashboard');
    // ajax
    Route::get('/ajax/users', [AjaxController::class,'getUsers'] )->name('admin.ajax.users');
    Route::get('/ajax/courses', [AjaxController::class,'getCourses'] )->name('admin.ajax.courses');

   Route::get('/categories', [AdminCategoryController::class,'index'] )->name('admin.courses.categories');
   Route::post('/categories', [AdminCategoryController::class,'store'] )->name('admin.courses.categories.store');
   Route::delete('/categories/{id}', [AdminCategoryController::class,'destroy'] )->name('admin.courses.categories.destroy');

   Route::get('/courses', [AdminCourseController::class,'index'] )->name('admin.courses');
   Route::get('/course/review/{course:slug}', [AdminCourseController::class,'review'] )->name('admin.course.review');
   Route::put('/course/{course:id}/set/{status}', [AdminCourseController::class,'set'] )->name('admin.course.set');

   Route::get('/enrollments', [ManageEnrollmentsController::class,'index'] )->name('admin.enrollments');
   Route::put('/enrollments/{enrollment:id}/toggle_completed', [ManageEnrollmentsController::class,'toggleCompleted'] )->name('admin.enrollments.toggle_completed');
   Route::post('/enrollments',[ManageEnrollmentsController::class,'store'])->name("admin.enrollments.store");
   Route::delete('/enrollments/{enrollment:id}/delete', [ManageEnrollmentsController::class,'destroy'] )->name('admin.enrollment.destroy');

   Route::get('/discounts',[DiscountController::class,'index'])->name('admin.discounts');
   Route::post('/discount',[DiscountController::class,'store'])->name('admin.discount.store');
   Route::delete('/discount/{discount:id}',[DiscountController::class,'destroy'])->name('admin.discount.destroy');

   Route::get('/transactions', [TransactionController::class,'index'] )->name('admin.transactions');
   Route::put('/transactions/{id}/set/{status}', [TransactionController::class,'setStatus'] )->name('admin.transaction.set');
   Route::delete('/transactions/{id}', [TransactionController::class,'destroy'] )->name('admin.transaction.destroy');

   //review
    Route::get('/reviews', [ReviewController::class,'index'] )->name('admin.reviews');
    Route::put('/reviews/{review:id}/update', [ReviewController::class,'update'] )->name('admin.review.update');
    Route::delete('/reviews/{review:id}/delete', [ReviewController::class,'destroy'] )->name('admin.review.destroy');

    //payment
    Route::get('/payments', [PaymentSettingsController::class,'index'] )->name('admin.payments');
    Route::post('/payments', [PaymentSettingsController::class,'store'] )->name('admin.payments.store');
    Route::put('/payment/{id}/set_status', [PaymentSettingsController::class,'setStatus'] )->name('admin.payment.setStatus');
    Route::delete('/payment/{id}/delete', [PaymentSettingsController::class,'destroy'] )->name('admin.payment.destroy');

    //payout
    Route::get('/payouts',[PayoutController::class,'index'])->name('admin.payouts');
    Route::delete('/payouts/{payout:id}/delete',[PayoutController::class,'destroy'])->name('admin.payout.destroy');
    Route::put('/payouts/{payout:id}/set_status',[PayoutController::class,'setStatus'])->name('admin.payout.setStatus');

   // user 
   Route::get('/users', [UserController::class,'index'] )->name('admin.users');
   Route::get('/user/{user:id}/edit', [UserController::class,'edit'] )->name('admin.user.edit');
    Route::put('/user/{user:id}/update', [UserController::class,'update'] )->name('admin.user.update');
    Route::delete('/user/{user:id}/delete', [UserController::class,'destroy'] )->name('admin.user.destroy');
   Route::get('/login_as/{user:id}', [UserController::class,'login_as'] )->name('admin.user.login_as');


   //settings
    Route::get('/settings', [SettingController::class,'index'] )->name('admin.settings');
    Route::get('/settings/third_party' ,[SettingController::class,'thirdParty'] )->name('admin.settings.third_party');
    Route::put('/settings/update' ,[SettingController::class,'updateSettings'] )->name('admin.settings.put');
    Route::post('/settings',[SettingController::class,'update'])->name('admin.settings.update');
    Route::put('/settings/update/fee_trx',[SettingController::class,'updateFeeCheckout'])->name('admin.settings.fee');

    Route::get('/pages',[PageController::class,'index'])->name('admin.pages');
    Route::get('/page/create',[PageController::class,'create'])->name('admin.page.create');
    Route::post('/page',[PageController::class,'store'])->name('admin.page.store');
    Route::get('/page/{page:id}/edit',[PageController::class,'edit'])->name('admin.page.edit');
    Route::put('/page/{page:id}/update',[PageController::class,'update'])->name('admin.page.update');
    Route::delete('/page/{page:id}/delete',[PageController::class,'destroy'])->name('admin.page.destroy');
})
?>