<?php 

namespace App\Services\Impl;

use App\Models\User;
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


    public function loginSocialite($user): bool
    {
        $email = $user->email;
        // is exist space in $user->name
       $name = strpos($user->name, ' ') ? explode(' ', $user->name) : [$user->name, ''];
       $lastUserId = User::orderBy('id', 'desc')->first()->id;
       $username = $user->nickname ?? 'user' . $lastUserId . rand(1, 100);
       $user = User::create([
            'email' => $email,
            'username' => $username,
            'first_name' => $name[0],
            'last_name' => $name[1],
            'email_verified_at' => now(),
            'password' => bcrypt(rand(1000000, 9999999)),
            'role' => 'user',
            'status' => 'active',
        ]);
        Auth::login($user);
        return true;
    }
}

?>