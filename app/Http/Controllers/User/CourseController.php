<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Models\Course;
use Illuminate\Support\Facades\Auth;

class CourseController extends Controller
{
    public function learn($slug, $ordervideo = null)
    {

        $course = Course::with(['videos' => function($q){
            $q->orderBy('order_num', 'asc');
        } ])->with('instructor')->where('slug', $slug)->firstOrFail();
       $this->authorize('learn', $course);
       $course = app()->make('App\Http\Repositories\CourseRepository')->singleCourse($slug);
       $content = (app()->make('App\Http\Repositories\VideoRepository')->formatVideosBySection($course->videos));
       $video = $ordervideo == null ? $course->videos->first() : $course->videos->where('order_num', $ordervideo)->first();
       abort_if($video == null, 404);

       $next = $course->videos()->where('order_num', '>', $video->order_num)->first();     
     
        
        return inertia('User/Course/Learn',compact('course','content','video'));
    }
}
