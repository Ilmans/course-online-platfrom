<?php

namespace App\Http\Middleware;

use App\Models\Course;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

class ManageContentsMiddleware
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

        
        $course = $request->route()->parameter('course');
        // if($request->method() == 'POST' || $request->method() == 'PUT' || $request->method() == 'DELETE'){
        //     if($course->status == 'pending'){
               
        //         return redirect()->back()->with([
        //             'flash' => [
        //                 'type' => 'error',
        //                 'message' => 'Kursus anda sedang dalam proses persetujuan, silahkan tunggu sampai proses persetujuan selesai, silahkan batalkan permintaan request untuk mengelola konten/vide',
        //             ],
        //         ]);
        //     }
        // }
      
        if($request->user()->id != $course->user_id){
            return redirect()->route('home');
        }
        if (
            $request->route()->uri() ==
            'instructor/course/{course}/manage/contents'
        ) {


            if (
                !$course->name ||
                !$course->details ||
              
          
                !$course->thumbnail ||
                !$course->about ||
                !$course->requirements ||
                !$course->will_learn ||
                !$course->level ||
                !$course->language ||
                $course->categories()->count() == 0
            ) {
                return redirect()
                    ->route('instructor.course.basics', $course)
                    ->with([
                        'flash' => [
                            'type' => 'error',
                            'message' =>
                                'Silahkan lengkapi data kursus terlebih dahulu sebelum melanjutkan ke bagian lain',
                        ],
                    ]);
            }
        }
        return $next($request);
    }
}
