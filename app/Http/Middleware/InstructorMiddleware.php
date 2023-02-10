<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class InstructorMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Closure(\Illuminate\Http\Request): (\Illuminate\Http\Response|\Illuminate\Http\RedirectResponse)  $next
     * @return \Illuminate\Http\Response|\Illuminate\Http\RedirectResponse
     */
    public function handle(Request $request, Closure $next)
    {

        if($request->user()->role == 'admin'){
            return $next($request);
        }


        // if ($request->user()->role == 'instructor') {
        //     return $next($request);
        // }

        $user = $request->user();
        if (
            !$user->first_name ||
            !$user->last_name ||
            !$user->phone ||
           !$user->image ||
           !$user->cover ||
            !$user->bio ||
            !$user->social_links ||
            !$user->work_as ||
            !$user->sign 

        ) {
            return redirect()->route('user.settings')->with(['flash' => ['type' => 'warning', 'message' => __("Lengkapi profil anda untuk masuk ke halaman instruktur")]]);
        } else {
            $role = $user->role == 'admin' ? 'admin' : 'instructor';
            $user->role = $role;
            $user->save();
            return $next($request);
        }
    }
}
