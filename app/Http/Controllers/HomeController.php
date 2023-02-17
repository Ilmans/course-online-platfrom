<?php

namespace App\Http\Controllers;

use App\Http\Repositories\CourseRepository;
use App\Http\Repositories\LogicCoursesRepository;
use App\Models\Course;
use App\Models\Enrollment;
use App\Models\OrderHistory;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Inertia\Inertia;

class HomeController extends Controller
{
    protected $courseRepository;
    protected $logicCoursesRepository;

    public function __construct(CourseRepository $courseRepository,LogicCoursesRepository $logicCoursesRepository)
    {
        $this->courseRepository = $courseRepository;
        $this->logicCoursesRepository = $logicCoursesRepository;
    }
    public function index(Request $request)
    {
       $courses = Inertia::lazy(function () { return  Cache::remember('popularCourses', 60 * 60 , function () {
            return $this->courseRepository->popularCourses();
        }); });

        $most_searched_courses = $request->user() ? Inertia::lazy(fn () =>   Cache::remember('most_searched_courses', 60 * 60 , function () use($request){
           $this->logicCoursesRepository->coursesByUserSearch($request);
        })) : null;
        $recomendedCourses =  $request->user() ? Inertia::lazy(fn () =>  Cache::remember('recomendedCourses', 60 * 60 , function () use($request){
            $this->logicCoursesRepository->recomendedCourses($request);
        })) : null;
        $newestCourses = Inertia::lazy(function () { return  Cache::remember('newestCourses', 60 * 60 , function () {
            return $this->courseRepository->newestCourses();
        }); });
        return Inertia::render('Home', [
            'courses' =>  $courses,
            'most_searched_courses' => $most_searched_courses,
            'recomendedCourses' => $recomendedCourses,
            'newestCourses' => $newestCourses,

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
