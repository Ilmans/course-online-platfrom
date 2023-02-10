<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Repositories\CourseRepository;
use App\Http\Resources\CoursesResource;
use App\Models\Category;
use App\Models\Course;
use App\Models\Video;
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
        $courses = fn () => $this->courseRepository->filterCourses($request , Course::with('instructor'))->orderBy('created_at', 'desc')->paginate(10);
        $category = Category::where('parent_id', null)->get();
        $filters = $request->all();
        return inertia('Admin/Courses/Index', compact('courses','category' , 'filters'));
    }

    public function review(Course $course)
    {
        $singlecourse = CoursesResource::make($this->courseRepository->singleCourse($course->slug, false) );
        $videos = app()->make('App\Http\Repositories\VideoRepository')->getVideosByCourse($course,'admin');
        $content = app()->make('App\Http\Repositories\VideoRepository')->formatVideosBySection($videos);
        return inertia('Admin/Courses/Review', compact('singlecourse','content'));
    }

    public function set(Course $course, $status, Request $request)
    {
       
        if($course->status == 'draft') {
            return back()->with(['flash' => ['message' => __("Tidak bisa merubah kursus yang ber status Draft."), 'type' => 'warning']]);
        }

        if($status === $course->status) {
            return back()->with(['flash' => ['message' => __("Kursus sudah ber status $status."), 'type' => 'warning']]);
        }

        try {
           
                Cache::forget('rejected-course-' . $course->id);
                 app()->make('App\Http\Repositories\VideoRepository')->refreshVideoWhenCourseUpdateByAdmin($course,$request->status);
           
             
             // update course status
             $course->status = $status;
             $course->message = $status === 'unpublished' ? $request->reason : null;
             $course->save();
             // save last course data to cache
             Cache::rememberForever('rejected-course-' . $course->id, function () use ($course) {
                 return true;
             });
             return back()->with(['flash' => ['message' => __("Kursus berhasil di $status."), 'type' => 'success']]);
        } catch (\Throwable $th) {
          $message = $th->getMessage();
            return back()->with(['flash' => ['message' => $message, 'type' => 'error']]);
        }

    }
 
}
