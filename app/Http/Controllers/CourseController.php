<?php

namespace App\Http\Controllers;

use App\Http\Repositories\CourseCategoryRepository;
use App\Http\Repositories\CourseRepository;
use App\Http\Repositories\ReviewRepository;
use App\Http\Resources\CoursesResource;
use App\Http\Resources\InstructorResource;
use App\Models\Course;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class CourseController extends Controller
{
    private $courseRepository;
    public function __construct(CourseRepository $courseRepository)
    {
        $this->courseRepository = $courseRepository;
    }

    public function show($slug,Request $request)
    {
        $course = $this->courseRepository->singleCourse($slug);
      
        $can = ['learn' =>  $request->user() ? $request->user()->can('learn', $course) : false,];
        // insert to activies if user login and the user not yet learn this course and not the instructor
        if ($request->user() && !$can['learn'] && $request->user()->id != $course->instructor_id) {
            $data = $course->categories->pluck('name')->implode(' ') . ' ' . $course->name;
        
            app()->make('App\Http\Repositories\ActivityRepository')->save($request, 'view', $data);
        }
      
        $similiarCourses = Inertia::lazy(function ()use($course) {
            return Cache::remember('similiarCourses'.$course->id, 60*60 , fn () => $this->courseRepository->similiarCourses($course));
        });
        $content = Cache::rememberForever('content'.$course->id, function ()use($course){
            return app()->make('App\Http\Repositories\VideoRepository')->formatVideosBySection($course->videos);
        }) ;
        $instructor = InstructorResource::make($course->instructor->load('reviews','courses'));
        $moreCourse = $this->courseRepository->moreCoursesByInstructor($course);
        $reviewsRepository = app(ReviewRepository::class);
        $reviews = [
            'percentage' => $reviewsRepository->percentageRating($course),
            'featured' => $reviewsRepository->featuredReviews($course),
        ];
        $url_preview = $course->videos->where('is_preview', true)->first() ? $course->videos->where('is_preview', true)->first()->url : null;
     
        $course = Cache::rememberForever('singleCourse'.$course->id,fn() => CoursesResource::make($course) );
        $label = $this->courseRepository->getLabelCourse($course);
      
      
        return inertia(
            'Course/Show',
            compact('course','similiarCourses', 'content', 'instructor', 'moreCourse', 'reviews','can','url_preview','label')
        );
    }

    public function search(Request $request,CourseCategoryRepository $courseCategoryRepository) : \Inertia\Response
    {
        $results = CoursesResource::collection($this->courseRepository->filterCourses($request,Course::query())->published()->orderBy('created_at','desc')->paginate(12)->withQueryString());
        $filteredCourses = $this->courseRepository->filterCourses($request,Course::query());
        $filtredcollection = $this->courseRepository->getDataFilters($request);
        $data = $courseCategoryRepository->getTotalDataForFilter($filtredcollection,$filteredCourses);
        $rating = $data['ratings'];
        $prices = $data['prices'];
        $levels = $data['levels'];
        $filters = $request->all();
        return inertia('Course/Search',compact( 'results','rating','prices','levels','filters' )
        );
    }
}
