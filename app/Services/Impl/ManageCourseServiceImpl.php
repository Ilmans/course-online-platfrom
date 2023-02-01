<?php 


namespace App\Services\Impl;

use App\Services\ManageCourseService;
use Illuminate\Support\Str;

class ManageCourseServiceImpl implements ManageCourseService
{
    public function store($request) : bool 
    {
        if($request->user()->courses()->whereStatus('draft')->count() > 3){
            return false;
        }
        $request->user()->courses()->create([
          'name' => $request->name,
          'slug' => Str::slug($request->name),
        ]);
        return true;
    }

  }

?>