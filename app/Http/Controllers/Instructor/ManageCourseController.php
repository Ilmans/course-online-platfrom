<?php

namespace App\Http\Controllers\Instructor;

use App\Http\Controllers\Controller;
use App\Http\Resources\ManageCourseResource;
use App\Models\Category;
use App\Models\Course;
use App\Services\ManageCourseService;
use Illuminate\Http\Request;

class ManageCourseController extends Controller
{

    private $manageCourseService;
    public function __construct(ManageCourseService $manageCourseService)
    {
        $this->manageCourseService = $manageCourseService;
    }
    
    public function store(Request $request){
        $request->validate(['name' => 'required']);
        if($this->manageCourseService->store($request)){
            return redirect()->route('instructor.courses');
        }
        return back()->with('error', 'You can only create 3 courses');
    }

    public function basics(Course $course){
        $course = ManageCourseResource::make($course->load(['categories']));
        $categories = Category::with('children')->whereNull('parent_id')->get();
        return inertia('Instructor/ManageCourse/Basic', compact('course','categories'));
    }
}
