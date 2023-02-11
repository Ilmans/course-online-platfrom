<?php 

namespace App\Http\Repositories;

use App\Models\Review;
use Illuminate\Support\Facades\Cache;

class ReviewRepository 
{
   
   
   public function percentageRating ($model) : array
   {
      $total = $model->reviews()->count();
      $data = $model->reviews()->selectRaw('rating,count(*) as count')
      ->groupBy('rating')->get()
      ->mapWithKeys(function ($item) use ($total){
          return [$item->rating => round($item->count / $total * 100)];
      })->toArray();

      $percentage = array();
      for ($i = 1; $i <= 5; $i++){
        $percentage[] =  [$i => array_key_exists($i, $data) ? $data[$i] : 0];
      }

      return $percentage;
     
   }


   public function storeReview($model,$id,$review,$rating)
   {
      Review::updateOrCreate(
         [
             'user_id' => auth()->user()->id,
             'reviewable_id' => $id,
             'reviewable_type' => $model,
         ],
         [
             'review' => $review,
             'rating' => $rating,
         ]
       );
   }

   public function featuredReviews($model) : array
   {
      $cachename = $model instanceof \App\Models\Course ? 'featuredReviews-course'.$model->id : 'featuredReviews-instructor'.$model->id;
     return Cache::rememberForever($cachename, function () use ($model){
         return $model->reviews()->with(['user'])->orderBy('rating','desc','review')->take(10)->get()->map(function ($item){
            return [
               'user' => [
                  'name' => $item->user->name,
                  'image' => $item->user->image,
               ],
               'rating' => $item->rating,
               'review' => $item->review,
            ];
         })->toArray();
      });
    
   }


     public function paginateReviews($type = 'all',$userid = null){

        $reviews =  Review::with(['reviewable'])
        ->leftJoin('users', 'users.id', '=', 'reviews.reviewable_id', 'and', 'reviews.reviewable_type', '=', 'App\Models\User')
        ->leftJoin('courses', 'courses.id', '=', 'reviews.reviewable_id', 'and', 'reviews.reviewable_type', '=', 'App\Models\Course');

        if($userid != null){
            $reviews->where('reviews.user_id', $userid);
        } else {
            $reviews->with(['user']);
        }

        if($type == 'course'){
            $reviews->where('reviews.reviewable_type', 'App\Models\Course');
        }else if($type == 'instructor'){
            $reviews->where('reviews.reviewable_type', 'App\Models\User');
        } 

        return $reviews->paginate(10);
    }
   
}
?>

