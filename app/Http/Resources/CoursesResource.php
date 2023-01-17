<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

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

    
        return [
            'id' => $this->id,
            'title' => $this->title,
            'slug' => $this->slug,
            'name' => $this->name,
            'about' => $this->about,
            'details' => $this->details,
            'image' => $this->image,
            'price' => $this->price,
            'level' => $this->level,
            'rating' => $this->rating,
            'instructor' => [
                'name' => $this->instructor->name,
                'username' => $this->instructor->username,
                'image' => $this->instructor->image,
            ],
            'total_videos' => $this->videos->count(),
            'total_reviews' => $this->reviews->count(),
            'total_students' => $this->students->count(),
            'thumbnail' => $this->thumbnail,
            'discount' => $this->discount ? [
                
                'discount_end' => $this->discount->discount_end,
                'percentage' => $this->discount->percentage,
                'price' => $this->price - ($this->price * $this->discount->percentage / 100),
            ] : null,
            'will_learn' => $this->will_learn,
            'requirements' => $this->requirements,
            'language' => $this->language,
            'certificate' => $this->certificate,
            'subcategories' => $this->categories()->subCategory()->pluck('name'),
            'category' => $this->categories()->category()->first()->name ?? null,
          
           
            
            'created_at' => $this->created_at,
            'updated_at' => $this->update_at,
            
        ];
    }
}
