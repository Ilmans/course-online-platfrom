<?php

namespace App\Http\Controllers;

use App\Http\Repositories\CourseCategoryRepository;
use App\Http\Repositories\CourseRepository;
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
    
            $filteredCourses = $this->courseRepository->filterCourses( $request,$course); // builder
            $results = $this->courseRepository->getDataFilters($request, $course); // collection
            $data = $courseCategoryRepository->courseFilterData($results,$filteredCourses);
            $rating = $data['rating'];
            $prices = $data['prices'];
            $levels = $data['levels'];

            return compact('results','rating',
                'prices',
                'levels');
        });

    
       $popularr = Inertia::lazy(function()use($category){
           return Cache::remember('popularCourse-topic', 60 * 60 , function () use ($category) {
               return $this->courseRepository->popularCourses(6,Course::query()->whereHas('categories', function ($q) use ($category) { $q->where('category_id', $category->id); }));
           });
       });
      

        $filters = $request->all();
        $subcategories = Inertia::lazy(fn() => $courseCategoryRepository->getSubCategoriesByCourses($request,$category->id)); 
      

        return inertia(
            'Course/Topic',
            compact('category',
            'popularr',
             'filters', 
                'datac',
            // 'results',
             'subcategories',
           //  'rating',
              //  'prices',
               // 'levels'
            )
        );
    }
}
