<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Http\Repositories\VideoRepository;
use App\Http\Resources\CoursesResource;
use App\Http\Resources\InstructorResource;
use App\Models\Course;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Inertia\Inertia;

class CourseController extends Controller
{

    protected $videoRepository;

    public function __construct(VideoRepository $videoRepository)
    {
        $this->videoRepository = $videoRepository;
    }
    public function learn(Request $request,$slug, $slugvideo = null)
    {
       
        $course = Course::with(['videos' => function($q){
            $q->orderBy('order_num', 'asc');
        } ])->with('instructor')->where('slug', $slug)->firstOrFail();
    
       $this->authorize('learn', $course);
       
       $viewAs = $request->user()->id == $course->user_id ? 'instructor' : 'user';
       $content = Inertia::lazy(fn() =>  $this->videoRepository->formatVideosBySection($this->videoRepository->getVideosByCourse($course,$viewAs)));
       $video = $slugvideo == null ? $course->videos->first() : $course->videos->where('slug', $slugvideo)->first();
       abort_if($video == null, 404);
      
       // create progress if not exist , user_id and video_id
       $request->user()->progresVideos()->firstOrCreate(['video_id' => $video->id , 'course_id' => $course->id]);
       // next video in the same section
       $next = $this->videoRepository->nextVideo($content, $video);
       // course data
       $course = app()->make('App\Http\Repositories\CourseRepository')->singleCourse($slug,false);
       $instructor = Inertia::lazy(fn() =>InstructorResource::make($course->instructor->load(['reviews','courses']))) ;
       $course = CoursesResource::make($course);


       $info_review_user = [
            'is_student' => $viewAs == 'user' ? true : false,
            'review' => null,
         ];
       if($viewAs == 'user') {
           $user_instructor_reviews = $course->instructor->reviews()->where('user_id', $request->user()->id)->first() ;
            $info_review_user['review'] = $user_instructor_reviews;
       }


        return inertia('User/Course/Learn',compact('course','content','video','next','instructor','info_review_user'));
    }


    public function addOrRemoveWishlist(Course $course ,Request $request){
        $wishlist = $request->user()->wishlists()->where('course_id', $course->id)->first();
        if($wishlist){
            $wishlist->delete();
            return back()->with(['flash' => [
                'type' => 'success',
                'message' => 'Course removed from wishlist'
            ]]);
        } else {
            $request->user()->wishlists()->create(['course_id' => $course->id]);
        }
        return back()->with(['flash' => [
            'type' => 'success',
            'message' => 'Course added to wishlist'
        ]]);
    }
}
