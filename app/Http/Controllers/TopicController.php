<?php

namespace App\Http\Controllers;

use App\Http\Repositories\CourseCategoryRepository;
use App\Http\Repositories\CourseRepository;
use App\Models\Category;
use App\Models\Course;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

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
        $course = Course::query()->whereHas('categories', function ($q) use ( $category) {  $q->where('category_id', $category->id);
        });
      
      
        $filteredCourses = $this->courseRepository->filterCourses( $request,$course); // builder
        $filtered = $this->courseRepository->getDataFilters($request, $course); // collection
      
     

        $data = $courseCategoryRepository->courseFilterData($filtered,$filteredCourses);
        $rating = $data['rating'];
        $prices = $data['prices'];
        $levels = $data['levels'];
    
        $popularr = Cache::remember('popularCourse-topic', 60 * 60 , function () use ($category) {
            return $this->courseRepository->popularCourses(6,Course::query()->whereHas('categories', function ($q) use ($category) { $q->where('category_id', $category->id); }));
        });
      

        $filters = $request->all();
        $subcategories = fn() => $courseCategoryRepository->getSubCategoriesByCourses($request,$category->id); 
      

        return inertia(
            'Course/Topic',
            compact('category','popularr', 'filters', 'filtered','subcategories','rating',
                'prices',
                'levels'
            )
        );
    }
}
