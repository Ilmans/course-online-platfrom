<?php 

namespace App\Services\Impl;

use App\Services\AuthService;
use Illuminate\Support\Facades\Auth;

class AuthServiceImpl implements  AuthService
{
    public function login($email, $password) : bool
    {
       return Auth::attempt(['email' => $email, 'password' => $password]);
    }

    public function logout() : bool
    {
        Auth::logout();
        return true;
    }
}

?>