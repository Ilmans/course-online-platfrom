<?php

namespace App\Http\Repositories;

use App\Http\Resources\CoursesResource;
use Illuminate\Pagination\LengthAwarePaginator;
class StudentCourseRepository
{

    // get enrolled course by user 
    public function getEnrolledCourses($user, $iscompleted) : LengthAwarePaginator
    {
        $courses = $user
            ->enrolledCourses()
            ->select('courses.name', 'courses.user_id','enrollments.id as enrollment_id')
            ->withCount('videos')
            ->with(['reviews' => function ($q) use ($user) {
                $q->whereUserId($user->id);
            }])
            ->with([
                'instructor' => function ($q) {
                    $q->select('id', 'first_name','last_name');
                },
            ])
            ->whereIsCompleted($iscompleted)
            ->orderBy('enrollments.created_at', 'desc')
            ->paginate(12);
         

         
           
        return $courses;
    }

    public function getWishListCourses($user) : LengthAwarePaginator
    {
        
        $courses = $user
            ->wishlists()->with(['course' => function ($q) {
                return app(CourseRepository::class)->relationsForList($q)
               ->withAvg('reviews', 'rating',0);

            
            }])
            ->orderBy('created_at', 'desc')
            ->paginate(12);

        return $courses;
    }
}
?>
