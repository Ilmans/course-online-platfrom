<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

class HomeController extends Controller
{
    public function index()
    {
        $popularCourse = fn () => Cache::remember('popularCourses', 60 * 60 , function () {
            return app(\App\Http\Repositories\CourseRepository::class)->popularCourses();
        });
        return inertia('Home', [
            'courses' => $popularCourse
        ]);
    }


   

    
}
