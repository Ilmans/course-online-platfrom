<?php

namespace App\Policies;

use App\Models\Course;
use App\Models\User;
use Illuminate\Auth\Access\HandlesAuthorization;
use Illuminate\Auth\Access\Response;

class CoursePolicy
{
    use HandlesAuthorization;

    /**
     * Create a new policy instance.
     *
     * @return void
     */
    public function __construct()
    {
        //
    }

    // 404 
    public function learn (?User $user, Course $course)
    {
      
        // enrollments is a relation in Course model
        if ($user->id == $course->user_id) {
            return Response::allow();
        }
        return $course->enrollments->contains('user_id', optional($user)->id) ;
          
       
    }

    public function manage (?User $user, Course $course)
    {
        return $user->id == $course->user_id;
    }
}
