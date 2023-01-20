<?php

namespace App\Http\Controllers;

use App\Http\Repositories\CourseRepository;
use App\Http\Repositories\ReviewRepository;
use App\Http\Resources\InstructorResource;
use App\Models\Category;
use App\Models\Course;
use Illuminate\Http\Request;


class CourseController extends Controller
{
    private $courseRepository;
    public function __construct (CourseRepository $courseRepository)
    {
        $this->courseRepository = $courseRepository;
    }

    public function show (Course $course)
    {
        $course = $this->courseRepository->singleCourse($course);
        $content = $this->courseRepository->content($course);
        $instructor = InstructorResource::make($course->instructor);
        $moreCourse = $this->courseRepository->moreCourses($course);
        $reviewsRepository = app(ReviewRepository::class);
        $reviews = [
            'percentage' => $reviewsRepository->percentageRating($course),
            'featured' => $reviewsRepository->featuredReviews($course),
        ];
        return inertia('Course/Show', compact('course', 'content','instructor','moreCourse','reviews'));
    }


    public function search (Request $request)
    {
     
        $results =   fn () => $this->courseRepository->getDataFilters($request);
        $categories = fn () => Category::whereNull('parent_id')->withCount(['courses' => function($q) use ($request){
          $this->courseRepository->filterCourses($request,$q);
        }])->get();

        $subcategorie = [];

        if($request->category){
         $subcategorie = Category::where('parent_id',$request->category)->withCount(['courses' => function($q) use ($request){
           $this->courseRepository->filterCourses($request,$q);
        }])->whereHas('courses', function($q) use($request){
            $this->courseRepository->filterCourses($request,$q);
        })->get();
        }

        $rating = [];
        // count each avg rating 
        for($i = 1; $i <= 5; $i++){
            $rating[$i] = $this->courseRepository->filterCourses($request)->whereHas('reviews',function($q) use ($i){
                $q->where('rating',$i);
            })->count();
        }
        

     

      
        $totalResults = 0;
        $filters = $request->all();
        return inertia('Course/Search', compact('categories','subcategorie','results','rating','totalResults','filters'));
    }
    
}
