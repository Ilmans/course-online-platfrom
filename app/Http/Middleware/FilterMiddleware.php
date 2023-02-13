<?php

namespace App\Http\Middleware;

use App\Models\Activity;
use App\Models\Category;
use Closure;
use Illuminate\Http\Request;

class FilterMiddleware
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
        // if(!$request->category && $request->subcategorie){
        //        $category_id = Category::where('id',$request->subcategorie)->exists() ? Category::find($request->subcategorie)->parent_id : null;
              
        // if($category_id == null){
        //     return redirect ()->route('courses.search');
        // }
        // return redirect()->route('courses.search',['category'=>$category_id,'subcategorie'=> $request->subcategorie,'kw'=>$request->kw]);
        
        // }

        if($request->kw && $request->user() && $request->user()->role == 'admin'){
            Activity::updateOrCreate([
                'user_id' => $request->user()->id,
                'type' => 'search',
                'data' => $request->kw
            ],[
                'count' => Activity::where('user_id',$request->user()->id)->where('type','search')->where('data',$request->kw)->exists() ? Activity::where('user_id',$request->user()->id)->where('type','search')->where('data',$request->kw)->first()->count + 1 : 1
            ]);

        }


        // filter parameters url not null or empty string

        $query = $request->query();
        $queryCount = count($query);
        foreach ($query as $key => $value) {
            if($value == null){
                unset($query[$key]);
            }
        }
        if ($queryCount > count($query)) {
            $path = url()->current() . (!empty($query) ? '/?' . http_build_query($query) : '');
            return redirect()->to($path);
        }
      
        return $next($request);
    }
}
