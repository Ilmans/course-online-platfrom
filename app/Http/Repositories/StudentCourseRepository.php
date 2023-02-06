<?php

namespace App\Http\Repositories;
use Illuminate\Pagination\LengthAwarePaginator;
class StudentCourseRepository
{

    // get enrolled course by user 
    public function getEnrolledCourses($user, $iscompleted) : LengthAwarePaginator
    {
        $courses = $user
            ->enrolledCourses()
            ->select('courses.name', 'courses.user_id')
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
}
?>
