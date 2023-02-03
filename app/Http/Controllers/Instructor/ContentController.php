<?php

namespace App\Http\Controllers\Instructor;

use App\Http\Controllers\Controller;
use App\Models\Course;
use Illuminate\Support\Str;
use Illuminate\Http\Request;


class ContentController extends Controller
{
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
       

        $video = $request->file('video');
        $videoname = Str::slug($request->title) . '.' . $video->getClientOriginalExtension();
        $video->storeAs('video-courses/' . $course->id , $videoname,'s3');

        
        $is_preview = $request->order_num == 1 ? true : false;
          $uploaded = $course->videos()->updateOrCreate([
            'section' => $request->section,
            'order_num' => $request->order_num,
        ],[
            'title' => $request->title,
            'url' => $videoname,
            'is_preview' => $is_preview,
            'description' => $request->description,
            'duration' => $request->duration,
        ]);
    
    
        return response()->json([
            'message' => 'Video ' . $request->title . ' berhasil diunggah',
            'uploaded' => $uploaded,
        ], 200);

        
    }

  

}
