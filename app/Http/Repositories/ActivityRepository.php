<?php 

namespace App\Http\Repositories;

use App\Models\Activity;

class ActivityRepository
{
    public function __construct()
    {

    }


    public function save ($request,$type,$data){
      // dont duplikat count
      $between = now()->subMinutes(1);
      $count = Activity::whereUserId($request->user()->id)->whereType($type)->whereData($data)->where('created_at','>',$between)->exists();
      if($count) return;
      $count = Activity::whereUserId($request->user()->id)->whereType($type)->whereData($data)->exists() ? Activity::whereUserId($request->user()->id)->whereType($type)->whereData($data)->first()->count + 1 : 1;
       Activity::updateOrCreate([
                'user_id' => $request->user()->id,
                'type' => $type,
                'data' => $data
            ],[
                'count' => $count  ]);
    }

    


    public function getActivities($request,$type){
     return  Activity::whereUserId($request->user()->id)->whereType($type)->orderBy('created_at', 'desc')->orderBy('count', 'desc')
     ->orderBy('created_at', 'desc')
                    ->where('created_at', '>', now()->subDays(7))
                    ->distinct('data')
                    ->take(5)
                    ->pluck('data');
    }
}

?>