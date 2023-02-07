<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\Enrollment;
use App\Models\OrderHistory;
use Illuminate\Http\Request;

class DownloadablePageController extends Controller
{
    public function invoice (OrderHistory $orderHistory, Request $request){
         abort_if($orderHistory->user_id != auth()->id(),404);
         $orderHistory = $orderHistory->load('course','user');
         return view('page.invoice',compact('orderHistory'));
    }

    public function certificate (Enrollment $enrollment , Request $request){
        abort_if($enrollment->user_id != auth()->id() || $enrollment->is_completed == false,404);
        $user = $request->user();
        $course = Course::select('id','slug','name','user_id')->where('id',$enrollment->course_id)->with('instructor')->first();
     
        return view('page.certificate',compact('user','course','enrollment'));
    }
}
