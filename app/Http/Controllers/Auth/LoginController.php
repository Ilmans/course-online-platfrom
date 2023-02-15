<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Services\AuthService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class LoginController extends Controller
{
    private $authService;
    public function __construct(AuthService $authService)
    {
        $this->authService = $authService;
    }
    public function index () {
        return inertia('Auth/Login');
    }

    

    public function authenticate (Request $request) : RedirectResponse 
    {
        $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required'],
        ]);
        if ($this->authService->login($request->email, $request->password)) {
            $request->session()->regenerate();
            return redirect()->intended('/');
        }
       return back()->with('flash', [
            'type' => 'danger',
            'message' => __('Terjadi kesalahan saat login, periksa kembali email dan password anda atau daftar akun baru')
        ]);

    }



    public function redirectToGoogle()
    {
        return \Socialite::driver('google')->redirect();
    }

    public function handleGoogleCallback()
    {
        
        $user = \Socialite::driver('google')->stateless()->user();
        $checkUser = \App\Models\User::where('email', $user->email)->first();
        if ($checkUser) {
            Auth::login($checkUser);
            return redirect()->route('home')->with('flash', ['type' => 'success','message' => __('Selamat datang kembali, ' . $checkUser->first_name . ' ' . $checkUser->last_name)
            ]);
        }
        $this->authService->loginSocialite($user);
        return redirect()->route('home');
    }
}
