<?php

namespace App\Http\Controllers\Instructor;

use App\Http\Controllers\Controller;
use App\Models\Course;
use App\Models\Video;
use App\Services\ManageCourseService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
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
        $course->update([
            'status' => $course->status == 'published' ? 'pending' : $course->status
        ]);
        return back();
       
    }

    public function storeVideo(Course $course,Request $request){

        try {
            $newdata = $this->manageCourseService->storeVideo($request,$course);
            Cache::forget('rejected-course-' . $course->id);
            return response()->json([
                'error' => false,
                'message' => 'Video ' . $request->title . ' berhasil diunggah',
                'uploaded' => $newdata,
                'total_duration' => convertSecondsTohuman($course->duration)
            ], 200);
        } catch (\Throwable $th) {
            throw $th;
        }

        
    }

    public function updateDetailsVideo (Course $course,Video $video,Request $request){
        $data = $request->all();
        $data['slug'] = Str::slug($request->title);
        $course->videos()->where('id',$video->id)->update($data);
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


    public function deleteVideo(Course $course,Video $video){
        $this->manageCourseService->deleteVideo($video, $video->status == 'new');
        $courseStatus = $course->status == 'published' ? 'pending' : $course->status;
        $course->update(['status' => $courseStatus]);
         Cache::forget('rejected-course-' . $course->id);
        return back()->with(['flash' => ['type' => 'success', 'message' => __('Berhasil Menghapus Video')]]);
    }

    public function deleteVideoBySection(Course $course,Request $request){
        // if only one video in section and the url and title is null deleted , else update status to deleted
        $course->videos()->where('section',$request->section)->where('url',null)->where('title',null)->delete();
        $course->videos()->where('section',$request->section)->where('status','!=','deleted')->update(['status' => 'deleted']);
           $course->update([
            'status' => $course->status == 'published' ? 'pending' : $course->status
        ]);
        Cache::forget('rejected-course-' . $course->id);
        return back()->with(['flash' => ['type' => 'success', 'message' => __('Berhasil Menghapus Section Beserta Video')]]);
    }

  

}
