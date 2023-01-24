<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Models\ProgresVideos;
use App\Models\Video;
use Illuminate\Http\Request;

class ProgressVideoController extends Controller
{
    

    public function update(Request $request,Video $video) : void
    {

       if(!$request->ajax()) abort(404);
     
        
        $check = ProgresVideos::where('user_id', auth()->id())->where('video_id', $video->id)->first();
        if($check && $check->completed == 1) return;
        if($check && $check->progress > $request->currenttime) return;
        $isCompleted = $request->currenttime * 100 / $request->totaltime >= 85 ? 1 : 0;
        $check->update([
            'progress' => $request->currenttime,
            'completed' => $isCompleted
        ]
        );
        
    }
}
