<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Auth\Events\PasswordReset;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Str;
class ForgotPasswordController extends Controller
{
    public function index () {
        return inertia('Auth/ForgotPassword');
    }

    public function sendResetLinkEmail(Request $request){
        $request->validate([
            'email' => ['required', 'string', 'email', 'max:255', 'exists:users'],
        ]);

        $status = Password::sendResetLink(
            $request->only('email')
        );
      

        if ($status == Password::RESET_LINK_SENT) {
            return back()->with(['flash' => ['type' => 'success','message' => __('Link reset password berhasil dikirim ke email anda')]]);
        } else {
            return back()->withErrors(['email' => __($status)]);
        }

                  
    }

    public function showResetForm(Request $request, $token = null)
    {
    
        if($token== null || $request->email == null){
            return redirect()->route('password.request')->with('flash', ['type' => 'error','message' => __('Link reset password tidak valid/Kadaluarsa')]);
        }
        return inertia('Auth/ResetPassword', ['token' => $token,'email' => $request->email]);
    }

    public function reset(Request $request)
    {
        $request->validate([
            'token' => ['required'],
            'email' => ['required', 'string', 'email', 'max:255', 'exists:users'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
        ]);

        $status = Password::reset(
            $request->only('email', 'password', 'password_confirmation', 'token'),
            function ($user, $password) {
                $user->forceFill([
                    'password' => Hash::make($password)
                ])->setRememberToken(Str::random(60));

                $user->save();

                event(new PasswordReset($user));
            }
        );

        return $status == Password::PASSWORD_RESET
                    ? redirect()->route('login')->with('flash', ['type' => 'success','message' => __('Password berhasil diubah, silahkan login')
                    ])
                    : back()->withErrors(['email' => [__($status)]]);
    }
}
