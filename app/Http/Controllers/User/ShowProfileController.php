<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Http\Repositories\CourseRepository;
use App\Http\Repositories\UserRepository;
use App\Http\Resources\CoursesResource;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ShowProfileController extends Controller
{
    /**
     * Handle the incoming request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function __invoke(User $user,UserRepository $userRepository,CourseRepository $courseRepository)
    {
      
        $singleuser = $userRepository->singleUser($user);
        $usercourses = Inertia::lazy(fn() => CoursesResource::collection($courseRepository->relationsForList($user->courses())->paginate(9)) ) ;
        return inertia('ShowUser',compact('singleuser','usercourses'));
    }
}
