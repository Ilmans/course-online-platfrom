<?php 

namespace App\Http\Repositories;


class VideoRepository {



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
                if($value['section'] == $video->section){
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
  
}
?>