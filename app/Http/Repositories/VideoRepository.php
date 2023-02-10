<?php 

namespace App\Http\Repositories;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Storage;

class VideoRepository {



    public function getVideosByCourse($course,$role = 'user'){

        if($role == 'admin'){
            $in = ['active', 'new', 'deleted'];
        } else if($role == 'instructor'){
            $in = ['active', 'new'];
        } else {
            $in = ['active'];
        }
        return $course->videos()->with(['progress' => function($q){
            $q->where('user_id', auth()->user()->id);
        }])->orderBy('order_num')->whereIn('status',$in)->get();

    }

   public function formatVideosBySection($videos){
        $section = [];
        foreach($videos as $video){
                if(!in_array($video->section, array_column($section, 'section'))){
                    $section[] = [
                        'id' => $video->id,
                        'section' => $video->section,
                        'duration' => 0,
                        'videos' => [],
                       
                    ];
                  
                }
        }
        foreach($section as $key => $value){
            foreach($videos as $video){
                if($value['section'] == $video->section && $video->url != null){
                    $durationNormal = $section[$key]['duration'] + $video->duration;
                    $video->duration = convertSecondsTohuman($video->duration);
                    $section[$key]['duration'] = $durationNormal;
                    $section[$key]['videos'][] = $video;  
                }
            }
            $section[$key]['duration'] = convertSecondsTohuman($section[$key]['duration']);
        }
        return $section;
  }

  public function nextVideo($content, $video) 
  {
        $next = null;
        foreach($content as $key => $value){
            if($value['section'] == $video->section){
                $videos = $value['videos'];
                foreach($videos as $k => $v){
                    if($v->id == $video->id){
                        if(isset($videos[$k+1])){
                            $next = $videos[$k+1];
                        }else{
                            if(isset($content[$key+1])){
                                $next = $content[$key+1]['videos'][0];
                            }
                        }
                    }
                }
            }
        }
      
        return $next;
  }



  public function refreshVideoWhenCourseUpdateByAdmin($course,$status)
  {
        $videos = $course->videos()->whereIn('status', ['new', 'deleted'])->get();
        
        foreach($videos as $video){
           if($video->status == 'deleted'){
                switch ($status) {
                    // delete permanent deleted video and move video file to trash if status course is published
                    case 'published';
                             $namefile = $video->getRawOriginal('url');
                             Storage::disk('s3')->move('video-courses/' . $course->id . '/' . $namefile, 'video-courses/' . $course->id . '/trash/' . $namefile);
                             $video->delete();
                    break;
                    // change deleted video deleted to active, because admin rejected change video
                    case 'unpublished';
                            $video->status = 'active';
                            $video->save();
                    break;
                    default:
                    break;
             }
           } else {
               $video->status = $status == 'published' ? 'active' : 'new';
               $video->save();
           }  
        }
        $course->videos()->whereNull('title')->whereNull('url')->delete();
        return true;
  }
  
}
?>