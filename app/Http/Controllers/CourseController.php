<?php

namespace App\Http\Controllers;

use App\Http\Repositories\CourseRepository;
use App\Http\Resources\InstructorResource;
use App\Models\Course;
use App\Models\Video;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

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
      
 
         
        return inertia('Course/Show', compact('course', 'content','instructor','moreCourse'));
    }
    
}
