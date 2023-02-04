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
        $can = [
            'learn' =>  $request->user() ? $request->user()->can('learn', $course) : false,
        ];
      
        $similiarCourses = fn () => $this->courseRepository->similiarCourses($course);
        $content = Cache::rememberForever('content'.$course->id, function ()use($course){
            return app()->make('App\Http\Repositories\VideoRepository')->formatVideosBySection($course->videos);
        }) ;
        $instructor = InstructorResource::make($course->instructor);
        $moreCourse = $this->courseRepository->moreCoursesByInstructor($course);
        $reviewsRepository = app(ReviewRepository::class);
        $reviews = [
            'percentage' => $reviewsRepository->percentageRating($course),
            'featured' => $reviewsRepository->featuredReviews($course),
        ];
        $url_preview = $course->videos->where('is_preview', true)->first()->url;
     
        $course = CoursesResource::make($course);
      
        return inertia(
            'Course/Show',
            compact('course','similiarCourses', 'content', 'instructor', 'moreCourse', 'reviews','can','url_preview')
        );
    }

    public function search(Request $request,CourseCategoryRepository $courseCategoryRepository) : \Inertia\Response
    {
        $filteredCourses = $this->courseRepository->filterCourses($request,Course::query());
        $categories = fn() => $courseCategoryRepository->getCategoriesByCourses($request);
        $subcategorie = $request->category ? fn() => $courseCategoryRepository->getSubCategoriesByCourses($request) : [];
        $results = fn() => $this->courseRepository->getDataFilters($request);
        $total  = $filteredCourses->count();
        $f = [];
        for ($i = 1; $i <= 5; $i++) {
            $f[$i] = $filteredCourses
                ->whereHas('reviews', function ($q) use ($i) {
                    $q->havingRaw('avg(rating) >= ?', [$i]);
                })
                ->count();
        }
        $rating = fn() => $f;
        $prices = fn() => [
            'All' => $total,
            'Free' => $this->courseRepository->filterCourses($request, Course::free())->count(),
            'Paid' => $this->courseRepository->filterCourses($request, Course::paid())->count(),
        ];
        $countByLevel = $this->courseRepository->filterCourses($request, Course::query())->select('level', DB::raw('count(*) as total'))
            ->groupBy('level')
            ->pluck('total','level')
            ->toArray();

         $levels = fn() => [
            'All' => $total,
            'Beginner' => $countByLevel['beginner'] ?? 0,
            'Intermediate' => $countByLevel['intermediate'] ?? 0,
            'Advanced' => $countByLevel['advanced'] ?? 0,

        ];
        $filters = $request->all();
        return inertia('Course/Search',compact('categories','subcategorie', 'results','rating','prices','levels','filters' )
        );
    }
}
