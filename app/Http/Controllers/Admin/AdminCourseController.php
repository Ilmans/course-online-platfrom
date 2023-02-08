<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Repositories\CourseRepository;
use App\Http\Resources\CoursesResource;
use App\Models\Category;
use App\Models\Course;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

class AdminCourseController extends Controller
{
    private $courseRepository;

    public function __construct(CourseRepository $courseRepository)
    {
        $this->courseRepository = $courseRepository;
    }

    public function index(Request $request)
    {
        $courses = fn () => $this->courseRepository->filterCourses($request , Course::with('instructor'))->paginate(10)->withQueryString();
        $category = Category::where('parent_id', null)->get();
        $filters = $request->all();
        return inertia('Admin/Courses/Index', compact('courses','category' , 'filters'));
    }

    public function review(Course $course)
    {
        $singlecourse = CoursesResource::make($this->courseRepository->singleCourse($course->slug) );
        $videos = app()->make('App\Http\Repositories\VideoRepository')->getVideosByCourse($course,'admin');
    
        $content = app()->make('App\Http\Repositories\VideoRepository')->formatVideosBySection($videos);
     
        
        return inertia('Admin/Courses/Review', compact('singlecourse','content'));
    }
}
