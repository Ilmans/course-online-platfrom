<?php

namespace App\Http\Controllers\Instructor;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class InstructorController extends Controller
{
    public function courses (Request $request){
        $courses = fn () => $request->user()->courses()->paginate(10);
        return inertia('Instructor/Courses',compact('courses'));
    }


    
}
