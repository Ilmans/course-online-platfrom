<?php

namespace Database\Seeders;

use App\Models\Course;
use App\Models\Video;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class VideoSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {

        $dummyVideo = [
            'section' => 'Pengenalan',
            'title' => 'Pengenalan 1',
            'description' => 'Lorem ipsum dolor sit amet, consectetur adipiscing',
            'slug' => 'pengenalan-1',
            'url' => 'demo.mp4',
            // 20 minutes in second
            'duration' => 1200,
            'is_preview' => rand(0, 1),
            'or'


        ];
       $courses = Course::all();

       $i = 0;
         foreach ($courses as $course) {
             $i++;
             $duration = 0;
             $randomvideoinsection = rand(1, 5);
             $videoorder = 0;
            for ($section = 0; $section <= 5; $section++){
                    for ($video = 0; $video <= $randomvideoinsection; $video++){
                        $videoorder++;
                        $videoModel = new Video();
                        $videoModel->section = 'Section ' . $section;
                        $videoModel->title = 'Video ' . $videoorder;
                        $videoModel->description = 'Lorem ipsum dolor sit amet, consectetur adipiscing';
                        $videoModel->slug = 'video-' . $videoorder;
                        $videoModel->url = 'demovideo.mp4';
                        // 20 minutes in second
                        $videoModel->duration = rand(300, 1200);
                        $videoModel->is_preview = rand(0, 1);
                        $videoModel->course_id = $course->id;
                        $videoModel->save();
                        $duration += $videoModel->duration;
                    }
            }
            $course->duration = $duration;
            $course->save();

         }
           


    }
}
