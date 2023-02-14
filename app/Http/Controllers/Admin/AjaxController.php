<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Course;
use App\Models\User;
use Illuminate\Http\Request;

class AjaxController extends Controller
{
    public function getUsers(Request $request){
        $page = $request->page ?? 1;
        $users = User::select('id', 'first_name', 'email','last_name','phone');
        $users->when($request->search, function ($q)use($request){
             return  $q->where('first_name','like',"{$request->search}%")
                    ->orWhere('last_name','like',"{$request->search}%")
                    ->orWhere('email','like',"{$request->search}%")
                    ->orWhere('phone','like',"{$request->search}%");
        });

        $users = $users->paginate(10)->withQueryString();

        return response()->json($users);
    }


    public function getCourses (Request $request){
        $page = $request->page ?? 1;
        $courses = Course::select('id', 'name','price');
        $courses->when($request->search, function ($q)use($request){
             return  $q->where('name','like',"{$request->search}%")
                    ->orWhere('details','like',"{$request->search}%");
        });

        $courses = $courses->paginate(10)->withQueryString();

        return response()->json($courses);
    }
}
