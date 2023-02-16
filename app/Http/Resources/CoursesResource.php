<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Intervention\Image\Facades\Image;
class CoursesResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
     // count percentage each reviiew rating

   
        return [
            'id' => $this->id,
            'user_id' => $this->user_id,
            'title' => $this->title,
            'slug' => $this->slug,
            'name' => $this->name,
            'about' => $this->about,
            'details' => $this->details,
            'image' => $this->image,
            'price' => $this->price,
            'status' => $this->status,
            'level' => $this->level,
            'rating' => number_format($this->reviews->avg('rating'), 1),
            
           // 'videos' => $this->videos,
            'summary' => [
                'total_videos' => $this->videos_count,
                'total_reviews' => $this->reviews_count,
                'total_students' => $this->students_count,
                'total_duration' => convertSecondsTohuman($this->videos_sum_duration),
            ],
            // get url in s3 bucket
            'thumbnail' => $this->thumbnail,
            'discount' => $this->discount
                ? [
                   
                    'discount_end' => $this->discount->discount_end,
                    'percentage' => $this->discount->percentage,
                    'price' =>
                        $this->price -
                        ($this->price * $this->discount->percentage) / 100,
                ]
                : null,
            'instructor' => [
                'name' => $this->instructor->name,
                'username' => $this->instructor->username,
                'email' => $this->instructor->email,
                'phone' => $this->instructor->phone,
                'image' => $this->instructor->image,
            ],
           
            'will_learn' => $this->will_learn,
            'requirements' => $this->requirements,
            'language' => $this->language,
            'is_wishlist' => $this->isWishList($request),
          
            'subcategories' => $this->categories->pluck('name'),
            'category' => $this->categories->first()->name ?? null,

            'created_at' => $this->created_at,
            'updated_at' => $this->update_at,
        ];
    }

    public function isWishList($request)
    {
        return $request->user()
            ? $request->user()->wishlists->contains('course_id', $this->id)
            : false;
    }
}
