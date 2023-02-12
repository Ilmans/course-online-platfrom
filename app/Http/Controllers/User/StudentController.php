<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Http\Repositories\ReviewRepository;
use App\Http\Repositories\StudentCourseRepository;
use App\Http\Requests\UpdateProfileInformationRequest;
use App\Models\Review;
use Illuminate\Http\Request;

class StudentController extends Controller
{
    private $studentCourseRepository;
    public function __construct(StudentCourseRepository $studentCourseRepository)
    {
        $this->studentCourseRepository = $studentCourseRepository;
    }
    // list of student courses page
    public function courses(Request $request) 
    {
        $activeCourses = fn() => $this->studentCourseRepository->getEnrolledCourses($request->user(), 0);
        $completedCourses =  fn() => $this->studentCourseRepository->getEnrolledCourses($request->user(), 1);
        return inertia('User/Student/Courses' , compact('activeCourses', 'completedCourses'));
    }
    // profile settings page
    public function settings(Request $request)
    {
        $user = $request->user();
        return inertia('User/Settings',compact('user'));
    }


    // update profile information post request
    public function updateProfileInformation(UpdateProfileInformationRequest $request){
        // $request['skills'] = json_encode(explode(',', $request->skills));
        // $request['work_as'] = json_encode(explode(',', $request->work_as));
        $request->user()->update($request->all());
        return back()->with(['flash' => ['type' => 'success', 'message' => 'Profile information updated successfully']]);
    }

    //  history transaksi /pembayaran
    public function orderHistories(Request $request){
        $orderHistories = $request->user()->orderHistories()->with('course')->get();
        return inertia('User/Student/OrderHistories',compact('orderHistories'));
    }

    // list of reviews
    public function reviews(Request $request,ReviewRepository $reviewRepository){
        $instructor_review = $reviewRepository->paginateReviews('instructor',$request->user()->id);
        $course_review = $reviewRepository->paginateReviews('course',$request->user()->id);
        return inertia('User/Student/ListReviews',compact('instructor_review','course_review'));
    }

    // list of wishlist
    public function wishlists(Request $request){
        $wishlists = $this->studentCourseRepository->getWishlistCourses($request->user());
       
        return inertia('User/Student/Wishlists',compact('wishlists'));
    }
}
