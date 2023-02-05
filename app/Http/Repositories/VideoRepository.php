<?php 

namespace App\Http\Repositories;

use Illuminate\Support\Facades\Cache;

class VideoRepository {



    public function getVideosByCourse($course,$instructor = false){

        $videos = $course->videos()->with(['progress' => function($q){
            $q->where('user_id', auth()->user()->id);
        }])->orderBy('order_num');

        if($instructor){
           $videos->whereIn('status', ['active', 'new']);
        }else{
             $videos->whereIn('status', ['active','deleted']);
        }
        return $videos->get();
       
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
  
}
?>