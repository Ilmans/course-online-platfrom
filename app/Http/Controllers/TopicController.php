<?php

namespace App\Http\Controllers;

use App\Http\Repositories\CourseCategoryRepository;
use App\Http\Repositories\CourseRepository;
use App\Http\Resources\CoursesResource;
use App\Models\Category;
use App\Models\Course;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Inertia\Inertia;

class TopicController extends Controller
{
    protected $courseRepository;
    public function __construct(CourseRepository $courseRepository)
    {
        $this->courseRepository = $courseRepository;
    }

    public function index(Category $category,CourseCategoryRepository $courseCategoryRepository, Request $request)
    {
        abort_if($category->parent_id != null, 404);

        $datac = Inertia::lazy(function()use($category,$request,$courseCategoryRepository){
           
            $course = Course::query()->whereHas('categories', function ($q) use ( $category) {  $q->where('category_id', $category->id);
            });
    
            $results  = CoursesResource::collection($this->courseRepository->filterCourses($request,Course::query()->whereHas('categories', function ($q) use ( $category) {  $q->where('category_id', $category->id);
            }))->published ()->paginate(12)->withQueryString());
            $filteredCoursesBuilder = $this->courseRepository->filterCourses( $request,$course); // builder
            $filterCollection = $this->courseRepository->getDataFilters($request, $course); // collection
            $data = $courseCategoryRepository->getTotalDataForFilter($filterCollection,$filteredCoursesBuilder);
            $rating = $data['ratings'];
            $prices = $data['prices'];
            $levels = $data['levels'];

            $subcategories =  $courseCategoryRepository->getSubCategoriesByCourses($request,$category->id); 
            return compact('results','rating',
                'prices',
                'subcategories',
                'levels');
        });

    
       $popularr = Inertia::lazy(function()use($category){
           return Cache::remember('popularCourse-topic', 60 * 60 , function () use ($category) {
               return $this->courseRepository->popularCourses(6,Course::query()->whereHas('categories', function ($q) use ($category) { $q->where('category_id', $category->id); }));
           });
       });
      

        $filters = $request->all();
      

        return inertia(
            'Course/Topic',
            compact('category',
            'popularr',
             'filters', 
                'datac',
            // 'results',
         //  'subcategories',
           //  'rating',
              //  'prices',
               // 'levels'
            )
        );
    }
}
