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
            ->withSum(['reviews' => function ($q) use ($user) {
                $q->select('rating')->whereUserId($user->id);
            }], 'rating')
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
