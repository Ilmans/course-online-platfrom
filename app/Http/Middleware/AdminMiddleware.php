<?php

/**
 * Copyright (c) 2023, [Ilman Sunanuddin]
 * [Ilman Sunanuddin] [ilmansunannudin2@gmail.com] [6282298859671]
 * All rights reserved.
 *
 * This source code is licensed under the [MIT] license found in the
 * LICENSE file in the root directory of this source tree.
 */

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class AdminMiddleware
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

        // return 404 if not login or user is not admin
        $user = $request->user();
    
        if(!$request->user()->IsAdmin){
            return redirect()->route('home');
        }
        return $next($request);
    }
}
