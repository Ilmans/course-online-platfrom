<?php

namespace App\Http\Controllers\Instructor;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class InstructorController extends Controller
{
    public function courses (Request $request){
        $courses = $request->user()->courses();

        $courses->when($request->search,function($query,$search){
            $query->where('name','like','%'.$search.'%');
        });

        $courses->when($request->status,function($query,$status){
            if($status != 'all'){
           return $query->where('status',$status);
          }else {
            return $query ;
         }
        });

        $coursesdata = $courses->paginate(10);
        $filters = $request->only(['search','status']);
        return inertia('Instructor/Courses',compact('coursesdata','filters'));
    }


    
}
