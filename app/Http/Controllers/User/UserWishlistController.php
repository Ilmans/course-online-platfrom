<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Models\Course;
use Illuminate\Http\Request;

class UserWishlistController extends Controller
{
    //

     public function addOrRemoveWishlist(Course $course ,Request $request){
     
        $wishlist = $request->user()->wishlists()->where('course_id', $course->id)->first();
        if($wishlist){
            $wishlist->delete();
            return back()->with(['flash' => [
                'type' => 'success',
                'message' => 'Course removed from wishlist'
            ]]);
        } else {
            $data = $course->categories->pluck('name')->implode(" ") . ' ' . $course->name;
            app()->make('App\Http\Repositories\ActivityRepository')->save($request,'wishlist',$data);
            $request->user()->wishlists()->create(['course_id' => $course->id]);
        }
        return back()->with(['flash' => [
            'type' => 'success',
            'message' => 'Course added to wishlist'
        ]]);
    }
}
