<?php

namespace App\Http\Repositories;
use App\Http\Resources\UsersResource;
use App\Models\Enrollment;
use App\Models\OrderHistory;
use App\Models\User;

class UserRepository 
{
     public function getUsers($request)
     {
        $q = User::withCount(['courses','reviews','enrolledCourses','courseReviews'])->with('courseReviews','reviews');
        $q->when($request->search, function ($query) use ($request) {
            return $query->where('first_name', 'like', '%' . $request->search . '%')
                ->orWhere('email', 'like', '%' . $request->search . '%')
                ->orWhere('username', 'like', '%' . $request->search . '%')
                ->orWhere('last_name', 'like', '%' . $request->search . '%')
                ->orWhere('phone', 'like', '%' . $request->search . '%')
                ->orWhere('work_as', 'like', '%' . $request->search . '%')
                ->orWhere('skills', 'like', '%' . $request->search . '%');
        });

        return UsersResource::collection($q->paginate(10));
     }

     public function singleUser($user,$course = false)
     {
     
         return UsersResource::make($user->withCount(['courses','reviews','enrolledCourses','courseReviews','students'])->first()); 
     }


}
?>