<?php

use App\Http\Controllers\Auth\ForgotPasswordController;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Auth\LogoutController;
use App\Http\Controllers\Auth\RegisterController;
use App\Http\Controllers\CheckoutController;
use App\Http\Controllers\CourseController;
use App\Http\Controllers\DownloadablePageController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\Instructor\ContentController;
use App\Http\Controllers\Instructor\DashboardController;
use App\Http\Controllers\Instructor\InstructorController;
use App\Http\Controllers\Instructor\ManageCourseController;
use App\Http\Controllers\Instructor\PayoutController;
use App\Http\Controllers\MidtransCallbackController;
use App\Http\Controllers\PageController;
use App\Http\Controllers\setLocale;
use App\Http\Controllers\TopicController;
use App\Http\Controllers\User\CourseController as UserCourseController;
use App\Http\Controllers\User\ProgressVideoController;
use App\Http\Controllers\User\ShowProfileController;
use App\Http\Controllers\User\StudentController;
use App\Http\Controllers\User\UserReviewController;
use App\Http\Controllers\User\UserSettingController;
use App\Http\Controllers\User\UserWishlistController;
use Illuminate\Support\Facades\Route;

/**
 * Copyright (c) 2023, [Ilman Sunanuddin]
 * [Ilman Sunanuddin] [ilmansunannudin2@gmail.com] [6282298859671]
 * All rights reserved.
 *
 * This source code is licensed under the [MIT] license found in the
 * LICENSE file in the root directory of this source tree.
 */



Route::get('/', [HomeController::class,'index'] )->name('home');
Route::get('/user/{user:username}', ShowProfileController::class)->name('user.show');
 Route::get('/_/get_reviews/{id}/{type}', [UserReviewController::class,'getReviews'] )->name('reviews.get');
Route::middleware('guest')->group(function () {
    Route::get('/login', [App\Http\Controllers\Auth\LoginController::class,'index'])->name('login');
    Route::post('/login', [LoginController::class,'authenticate'])->name('authenticate');
    //LOGIN GOOGLE
    Route::get('/login/google', [LoginController::class,'redirectToGoogle'])->name('google.login');
    Route::get('/login/google/callback', [LoginController::class,'handleGoogleCallback'])->name('google.callback');
    Route::get('/register', [RegisterController::class,'index'])->name('register');
    Route::post('/register', [RegisterController::class,'store'])->name('register.store');

    Route::get('/reset_password', [ForgotPasswordController::class,'index'])->name('password.request');
    Route::post('/reset_password', [ForgotPasswordController::class,'sendResetLinkEmail'])->name('password.email');
    Route::get('/reset_password/{token}', [ForgotPasswordController::class,'showResetForm'])->name('password.reset');
    Route::post('/reset_password/{token}', [ForgotPasswordController::class,'reset'])->name('password.update');
 
});
Route::get('/contact_us', [PageController::class,'contactUs'] )->name('contact_us');
Route::get('/{page:slug}', [PageController::class,'index'] )->name('page');
Route::get('/courses/search', [CourseController::class,'search'] )->name('courses.search')->middleware('filter');
Route::get('/courses/{category:slug}', [TopicController::class,'index'] )->name('courses.topic')->middleware('filter');
Route::get('/course/{course:slug}', [CourseController::class,'show'] )->name('course.show');
Route::post('/midtrans/callback',[MidtransCallbackController::class,'index']);

Route::middleware('auth')->group(function () {
    // logout
    Route::post('/logout', LogoutController::class)->name('logout');
    Route::get('/learn/{slug}/{slugvideo?}', [UserCourseController::class ,'learn'] )->name('course.learn');
    Route::post('/update/watched/{video}', [ProgressVideoController::class ,'update'] )->name('progress.update');
    //user & student
    Route::get('/_/my_courses', [StudentController::class,'courses'] )->name('student.courses');
    Route::get('/_/order_histories',[StudentController::class,'orderHistories'])->name('student.order.histories');
    Route::get('/_/my_reviews',[StudentController::class,'reviews'])->name('student.reviews');
    Route::get('/_/my_wishlists',[StudentController::class,'wishlists'])->name('student.wishlists');
    Route::post('/wishlist/{course}/add_or_remove', [UserWishlistController::class,'addOrRemoveWishlist'] )->name('course.add_or_remove_wishlist');

    route::get('/invoice/{order_history:id}', [DownloadablePageController::class,'invoice'] )->name('invoice');
    route::get('/certificate/{enrollment:id}', [DownloadablePageController::class,'certificate'] )->name('certificate');

    Route::get('/checkout/{course:slug}', [CheckoutController::class,'index'] )->name('course.checkout');
    Route::post('/checkout/do_payment', [CheckoutController::class,'doPayment'] )->name('course.do_payment');
    Route::delete('/cancel_payment/{order_history:id}', [CheckoutController::class,'cancelPayment'] )->name('course.cancel_payment');
    Route::get('/checkout/success/{OrderID}', [CheckoutController::class,'success'] )->name('course.checkout.success');

    Route::get('/_/profile_settings', [StudentController::class,'settings'] )->name('user.settings');
    Route::post('profile_information/update', [StudentController::class,'updateProfileInformation'] )->name('user.profile-information.update')->middleware('demo');
    // update profile photo
    Route::post('profile_photo/update', [UserSettingController::class,'updateAvatar'] )->name('user.avatar.update')->middleware('demo');
    Route::post('cover/update', [UserSettingController::class,'updateCover'] )->name('user.cover.update')->middleware('demo');
    Route::post('social_links/update', [UserSettingController::class,'updateSocialLinks'] )->name('user.social_links.update')->middleware('demo');
    Route::post('sign/update', [UserSettingController::class,'updateSign'] )->name('user.sign.update')->middleware('demo');
    // update password
    Route::post('password/update', [UserSettingController::class,'updatePassword'] )->name('user.password.update')->middleware('demo');
    // submit review
    Route::post('/submit/review', [UserReviewController::class,'store'] )->name('review.store');
   
    // instructor
    Route::get('/instructor/dashboard',[DashboardController::class,'index'])->name('instructor.dashboard')->middleware('instructor')->middleware('demo');
    Route::get('/instructor/courses',[InstructorController::class,'courses'])->name('instructor.courses')->middleware('instructor')->middleware('demo');
    Route::post('instructor/course/create',[ManageCourseController::class,'store'])->name('instructor.course.store')->middleware('instructor')->middleware('demo');

    Route::get('/instructor/payouts',[PayoutController::class,'index'])->name('instructor.payouts')->middleware('instructor')->middleware('demo');
    Route::post('/instructor/payouts',[PayoutController::class,'request'])->name('instructor.payout.request')->middleware('instructor')->middleware('demo');


    Route::middleware('manage.contents' , 'demo')->group(function (
    ) {
         Route::get('instructor/course/{course:id}/manage/basics',[ManageCourseController::class,'basics'])->name('instructor.course.basics');
         Route::get('instructor/course/{course:id}/manage/contents',[ManageCourseController::class,'contents'])->name('instructor.course.contents');
         Route::get('instructor/course/{course:id}/settings',[ManageCourseController::class,'settings'])->name('instructor.course.settings');
         Route::post('instructor/course/{course:id}/request_review',[ManageCourseController::class,'requestReview'])->name('instructor.course.request_review');
         Route::put('instructor/unpublish/{course:id}',[ManageCourseController::class,'unpublish'])->name('instructor.course.unpublish');
         Route::delete('instructor/course/{course:id}/delete',[ManageCourseController::class,'destroy'])->name('instructor.course.delete');
         Route::post('instructor/course/{course:id}/update/basics',[ManageCourseController::class,'updateBasics'])->name('instructor.course.basics.update');
         Route::post('instructor/course/{course:id}/store/section',[ContentController::class,'storeSection'])->name('instructor.course.section.store'); 
         Route::delete('instructor/course/{course:id}/section/delete',[ContentController::class,'deleteVideoBySection'])->name('instructor.course.section.delete');
         Route::post('instructor/course/{course:id}/store/video',[ContentController::class,'storeVideo'])->name('instructor.course.video.store');
         Route::post('instructor/course/{course:id}/swipe/video',[ContentController::class,'swipeVideo'])->name('instructor.course.video.swipe');
         Route::put('instructor/course/{course:id}/{video:id}/update/details',[ContentController::class,'updateDetailsVideo'])->name('instructor.course.video.update');
         Route::delete('instructor/course/{course:id}/{video:id}/delete',[ContentController::class,'deleteVideo'])->name('instructor.course.video.delete');
    });
  

    

});







// locale
Route::post('/locale', setLocale::class)->name('locale');