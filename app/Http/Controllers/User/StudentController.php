<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Http\Repositories\StudentCourseRepository;
use Illuminate\Http\Request;

class StudentController extends Controller
{

    private $studentCourseRepository;

    public function __construct(StudentCourseRepository $studentCourseRepository)
    {
        $this->studentCourseRepository = $studentCourseRepository;
    }
    public function courses(Request $request) 
    {
      
        // get active and completed courses
        $activeCourses = fn() => $this->studentCourseRepository->getEnrolledCourses(auth()->user(), 0);
        $completedCourses =  fn() => $this->studentCourseRepository->getEnrolledCourses(auth()->user(), 1);
     
        return inertia('User/Student/Courses' , compact('activeCourses', 'completedCourses'));
    }
}
