<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\DB;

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
            'title' => $this->title,
            'slug' => $this->slug,
            'name' => $this->name,
            'about' => $this->about,
            'details' => $this->details,
            'image' => $this->image,
            'price' => $this->price,
            'level' => $this->level,
            'rating' => $this->rating,
            'summary' => [
                'total_videos' => $this->videos->count(),
                'total_reviews' => $this->reviews->count(),
                'total_students' => $this->students->count(),
                'total_duration' => convertSecondsTohuman($this->videos()->sum('duration'))
            ],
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
                'image' => $this->instructor->image,
            ],
            'will_learn' => $this->will_learn,
            'requirements' => $this->requirements,
            'language' => $this->language,
            'certificate' => $this->certificate,
            'subcategories' => $this->categories()
                ->subCategory()
                ->pluck('name'),
            'category' =>
                $this->categories()
                    ->category()
                    ->latest()->first()->name ?? null,

            'created_at' => $this->created_at,
            'updated_at' => $this->update_at,
        ];
    }
}
