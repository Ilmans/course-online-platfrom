<?php 
namespace App\Http\Repositories;

use App\Http\Resources\CoursesResource;
use App\Models\Course;

class CourseRepository
{


   

    public function popularCourses()
    {
       $query = Course::published()->popular()->take(6)->get();
        return CoursesResource::collection($query);
    }

   

    public function singleCourse($course)
    {
       return new CoursesResource($course);
    }

    // more courses by instructor
    public function moreCourses($course)
    {
        
        return CoursesResource::collection($course->instructor->courses()->published()->popular()->where('id', '!=', $course->id)->take(2)->get());
    }

    // content video group by section

    public function content($course)
    {
        return $course->videos()->select('section', 'id')
            ->groupBy('section')
            ->get()->each(function ($item) use ($course) {
                $item->videos = $course->videos()->where('section', $item->section)->get();
                $item->duration = convertSecondsTohuman($item->videos->sum('duration'));
                $item->videos->each(function ($video) {
                    $video->duration = convertSecondsTohuman($video->duration);
                });
            });
    }

}

?>