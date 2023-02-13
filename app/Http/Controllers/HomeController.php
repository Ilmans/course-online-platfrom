<?php

namespace App\Http\Controllers;

use App\Http\Repositories\CourseRepository;
use App\Models\Activity;
use App\Models\Course;
use App\Models\Enrollment;
use App\Models\OrderHistory;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index(Request $request, CourseRepository $courseRepository)
    {
       $courses = Inertia::lazy(function () { return  Cache::remember('popularCourses', 60 * 60 , function () {
            return app(\App\Http\Repositories\CourseRepository::class)->popularCourses();
        }); });

        $this->getCourses('all',$request->user()->id ?? null,$courseRepository);
        return Inertia::render('Home', [
            'courses' =>  $courses
        ]);
    }



    public function getCourses($type ,$user_id = null,CourseRepository $courseRepository ,$get ='best_seller_courses'){
        // best seller
        $best_seller_courses = Course::whereHas('enrollments', function ($query) {
            $query->where('status', 'completed');
        })->withCount('enrollments')->orderBy('enrollments_count', 'desc')->take(10)->get();

        // most clear lessons by students
        $most_clear_lessons = Course::whereHas('enrollments', function ($query) {
            $query->where('status', 'completed');
        })->withCount('enrollments')->orderBy('enrollments_count', 'desc')->take(10)->get();

        // by user search
        $datasearc = Activity::whereType('search')->orderBy('count', 'desc')->distinct('data')->take(10)->get();
        $most_search_courses_ids = [];
        foreach ($datasearc as $key => $value) {
            $course = Course::where('name', 'like', '%' . $value->data . '%')->
            orWhere('details', 'like', '%' . $value->data . '%')->
            orWhere('requirements', 'like', '%' . $value->data . '%')->
            orWhere('about', 'like', '%' . $value->data . '%')->
            orWhere('will_learn', 'like', '%' . $value->data . '%')->
            orWhereHas('categories', function ($query) use ($value) {
                $query->where('name', 'like', '%' . $value->data . '%');
            })->get();
            foreach ($course as $key => $value) {
                array_push($most_search_courses_ids, $value->id);
            }
        }
        $most_search_courses = Course::whereIn('id', $most_search_courses_ids)->take(10)->get();

        // because user bought
        $user_enrollments = OrderHistory::where('user_id', $user_id)->where('status', 'completed')->take(2)->orderBy('created_at', 'desc')->get();
        $user_enrollments_courses_ids = [];
        foreach ($user_enrollments as $key => $value) {
          $similiar = $courseRepository->similiarCourses($value->course);
            foreach ($similiar as $key => $value) {
               // if $value->id is no registered in enrollments courses
                if(count($user_enrollments_courses_ids) < 10){
                   $checkEnrollment = Enrollment::where('user_id',$user_id)->where('course_id',$value->id)->first();
                     if($checkEnrollment == null){
                      array_push($user_enrollments_courses_ids, $value->id);
                     }
                }
            }
            
        }


    }


   

    
}
