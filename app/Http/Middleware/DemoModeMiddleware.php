<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
class DemoModeMiddleware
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
       if(env('APP_DEMO') == 'ON') {

           if ($request->route()->getName() == 'instructor.course.video.store') {
                return response()->json(['error' => true, 'message' => 'Demo mode is active. You can\'t perform this action.'], 200);
           }
    
           if($request->method() == 'POST' || $request->method() == 'PUT' || $request->method() == 'DELETE') {
                return redirect()->back()->with(['flash' => ['type' => 'error', 'message' => 'Demo mode is active. You can\'t perform this action.']]);
            }
       }
        return $next($request);
    }
}
