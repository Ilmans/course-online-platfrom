<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Services\AuthService;
use Illuminate\Http\Request;

class LogoutController extends Controller
{
    /**
     * Handle the incoming request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function __invoke(Request $request, AuthService $authService)
    {
        $authService->logout();
        return redirect()->route('login')->with(['flash' => ['type' => 'success', 'message' => 'Logout Success']]);
        
    }
}
