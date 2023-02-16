<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class LoginAdminController extends Controller
{
    public function showLoginForm()
    {
        return inertia('Admin/Login');
    }


    public function login(Request $request)
    {
        if(!$request->filled('email', 'password')){
            return back()->with(['flash' => ['type' => 'error', 'message' => __("Isi semua kolom.") ]]);
        }
        $credentials = $request->only('email', 'password');


        if(!Auth::attempt($credentials)){
            return back()->with(['flash' => ['type' => 'error', 'message' => __("Tidak dapat masuk.") ]]);
    }
        $user = Auth::user();
        if($user->role == 'admin'){
            return redirect()->route('admin.dashboard');
        }

        return back()->with(['flash' => ['type' => 'error', 'message' => __("Tidak dapat masuk.") ]]);
    }
}
