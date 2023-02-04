<?php

namespace App\Http\Controllers\Instructor;

use App\Http\Controllers\Controller;
use App\Models\Course;
use App\Models\Video;
use App\Services\ManageCourseService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class ContentController extends Controller
{

    protected $manageCourseService;
    public function __construct(ManageCourseService $manageCourseService)
    {
        $this->manageCourseService = $manageCourseService;
    }

     public function storeSection(Course $course,Request $request){
        $request->validate(['section' => 'required|min:7']); 
        $checkSection = $course->videos()->whereNull('url')->whereNull('title')->exists();
        if($checkSection){
            return back()->with(['flash' => ['type' => 'error', 'message' => __('Upload setidaknya satu video untuk section yang kosong sebelum membuat section baru')]]);
        }
        $order_num = $course->videos()->where('section',$request->section)->max('order_num') + 1;
        $course->videos()->create([ 'section' => $request->section , 'order_num' => $order_num]);
        return back();
       
    }

    public function storeVideo(Course $course,Request $request){
        try {
            $newdata = $this->manageCourseService->storeVideo($request,$course);
            return response()->json([
                'message' => 'Video ' . $request->title . ' berhasil diunggah',
                'uploaded' => $newdata
            ], 200);
        } catch (\Throwable $th) {
            throw $th;
        }

        
    }

    public function updateDetailsVideo (Course $course,Video $video,Request $request){
    
       $course->videos()->where('id',$video->id)->update($request->all());
        return back()->with(['flash' => ['type' => 'success', 'message' => __('Video berhasil diperbarui')]]);
    }

    public function swipeVideo(Course $course,Request $request){
     
        try {
            $dragged = $course->videos()->where('id',$request->dragged)->where('section',$request->section)->first();
            $droped = $course->videos()->where('id',$request->dropped)->where('section',$request->section)->first();
            $ordernum1 = $dragged->order_num;
            $ordernum2 = $droped->order_num;
            $dragged->update(['order_num' => $ordernum2]);
            $droped->update(['order_num' => $ordernum1]);
            
            return back();
        } catch (\Throwable $th) {
            Log::error($th->getMessage());
            return back();
        }
    }

  

}
