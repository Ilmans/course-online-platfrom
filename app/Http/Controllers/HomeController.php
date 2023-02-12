<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index()
    {
       $courses = Inertia::lazy(function () { return  Cache::remember('popularCourses', 60 * 60 , function () {
            return app(\App\Http\Repositories\CourseRepository::class)->popularCourses();
        }); });
        return Inertia::render('Home', [
            'courses' =>  $courses
        ]);
    }


   

    
}
