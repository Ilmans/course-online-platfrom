<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Models\Course;
use App\Models\Enrollment;
use App\Models\ProgresVideos;
use App\Models\Video;
use Illuminate\Http\Request;

class ProgressVideoController extends Controller
{
    

    public function update(Request $request,Video $video)  : void
    {

        if(!$request->ajax()) abort(404);    
        // return if viewer is instructor, if user not enrolled, if user completed course
        if($request->instructorid == $request->user()->id) return;
        $enrollments = Enrollment::where('user_id', auth()->id())->where('course_id', $request->courseid)->first();
        if(!$enrollments || $enrollments->is_completed == 1) return;

        // check if progress video exist, and return if video already completed or progress is greater than currenttime
        $check = ProgresVideos::where('user_id', auth()->id())->where('video_id', $video->id)->first();
        if($check && $check->completed == 1) return;
        if($check && $check->progress > $request->currenttime) return;

        // change currentime to integers
        $currenttime = (int) $request->currenttime;
        $totaltime = (int) $request->totaltime;
        // count percentage of currenttime with totaltime
        $isCompleted = $currenttime * 100 / $totaltime > 85 ? 1 : 0;
        // update progress video
        $check->update([
            'progress' => $currenttime,
            'completed' => $isCompleted ? 1 : 0
        ]
        );
        // if video completed, update progress percentage to enrollment
        if($isCompleted){
            $countvideo = Video::whereCourseId($request->courseid)->count();
            $progressvideo = $request->user()->progresVideos()->where('course_id', $request->courseid)->where('completed', 1)->count();

            $percentage = $progressvideo * 100 / $countvideo;
            $iscoursecompleted = $progressvideo == $countvideo ? 1 : 0;
            $enrollments->update([
                'progress' => $percentage,
                'is_completed' => $iscoursecompleted
            ]);
        }
        
    }
}
