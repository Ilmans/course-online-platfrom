<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Services\AuthService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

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
}
