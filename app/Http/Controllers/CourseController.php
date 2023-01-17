<?php

namespace App\Http\Controllers;

use App\Http\Repositories\CourseRepository;
use App\Http\Resources\InstructorResource;
use App\Models\Course;
use App\Models\Video;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CourseController extends Controller
{
    private $courseRepository;
    public function __construct (CourseRepository $courseRepository)
    {
        $this->courseRepository = $courseRepository;
    }

    public function show (Course $course)
    {
        $course = $this->courseRepository->singleCourse($course);


       $content = DB::table('videos')
            ->select('section','id')
            ->where('course_id', $course->id)
            ->groupBy('section')
            ->get()->each(function ($item) use ($course) {
                $item->videos = Video::where('course_id', $course->id)
                    ->where('section', $item->section)
                    ->get();
                    $item->duration = convertSecondsTohuman($item->videos->sum('duration'));
                    $item->videos->each(function ($video) {
                        $video->duration = convertSecondsTohuman($video->duration);
                    });
            });

         $instructor = InstructorResource::make($course->instructor);
 
         
        return inertia('Course/Show', compact('course', 'content','instructor'));
    }
    
}
