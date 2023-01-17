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

}

?>