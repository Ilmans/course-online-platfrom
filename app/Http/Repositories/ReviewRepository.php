<?php 

namespace App\Http\Repositories;

use App\Models\Review;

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
      return $model->reviews()->orderBy('rating','desc','review')->take(5)->get()->map(function ($item){
         return [
            'user' => [
               'name' => $item->user->name,
               'image' => $item->user->image,
            ],
            'rating' => $item->rating,
            'review' => $item->review,
          //  'created_at' => $item->created_at->diffForHumans()
         ];
      })->toArray();
   }
}
?>

