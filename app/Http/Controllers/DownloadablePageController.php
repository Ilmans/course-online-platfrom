<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\Enrollment;
use App\Models\OrderHistory;
use App\Models\Setting;
use Illuminate\Http\Request;
use PDF;
class DownloadablePageController extends Controller
{
    public function invoice (OrderHistory $orderHistory, Request $request){
         abort_if($orderHistory->user_id != auth()->id(),404);
         $orderHistory = $orderHistory->load('course','user');
         return view('page.invoice',compact('orderHistory'));
    }

    public function certificate (Enrollment $enrollment , Request $request){
        abort_if($enrollment->user_id != auth()->id(),404);

        if( $enrollment->is_completed == 0){
            return redirect()->route('student.courses')->with(['flash' => ['type' => 'warning', 'message' => __("Selesaikan kursus terlebih dahulu untuk mendapatkan sertifikat")]]);
        }
        $config = Setting::whereIn('group',['general','contact'])->get()->mapWithKeys(function($item){
            return [$item['key'] => $item['value']];
        })->toArray();
        $user = $request->user();
        $course = Course::select('id','slug','name','user_id')->where('id',$enrollment->course_id)->with('instructor')->first();
       // return view('page.certificate',compact('user','course','enrollment','config'));
        // pdf full page not a4


       $pdf = PDF::loadView('page.certificate', compact('user','course','enrollment','config'))->setPaper([0, 0, 595.28, 841.89], 'landscape');
        return $pdf->stream('certificate"'.$course->name.'.pdf');
    //    return $pdf->stream('certificate"'.$course->name.'.pdf');
       
    }
}
