<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Repositories\UserRepository;
use App\Http\Requests\UpdateProfileInformationRequest;
use App\Http\Resources\UsersResource;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class UserController extends Controller
{


    protected $userRepository;
    public function __construct(UserRepository $userRepository)
    {
        $this->userRepository = $userRepository;
    }
    public function index(Request $request)
    {
        $users = Inertia::lazy(fn () => $this->userRepository->getUsers($request) ) ;
        $filters = $request->all();
        return inertia('Admin/Users/Index',compact('users','filters'));
    }

    public function edit (User $user)
    {
        $singleuser = $this->userRepository->singleUser($user);
        return inertia('Admin/Users/Edit',compact('singleuser'));
    }

    public function update(UpdateProfileInformationRequest $request, User $user)
    {
        if($request->new_password){$request->merge(['password' => bcrypt($request->new_password)]);}
        $user->update($request->all());
        return back()->with(['flash' => ['type' => 'success', 'message' => 'User updated successfully']]);
    }

    public function login_as(User $user,Request $request)
    {
        abort_if(!$request->user->is_admin,404);
        if($user->role === 'user'){
            return back()->with(['flash' => ['type' => 'error', 'message' => __("Pengguna ini bukan instruktur")]]);
        }
        auth()->login($user);
        return redirect()->route('instructor.dashboard');
    }

    public function destroy(User $user)
    {
        $user->forceDelete();
        
        return back()->with(['flash' => ['type' => 'success', 'message' => __("Pengguna berhasil dihapus")]]);
    }
}
