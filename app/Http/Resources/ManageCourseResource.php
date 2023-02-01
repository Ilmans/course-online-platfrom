<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class ManageCourseResource extends JsonResource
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
            'id' =>  $this->id,
            'name' => $this->name,
            'slug' => $this->slug,
            'details' => $this->details,
            'about' => $this->about,
            'image' => $this->image,
            'price' => $this->price,
            'category_id' => $this->categories->where('parent_id', null)->first()->id ?? null,
            'subcategories' => $this->categories->where('parent_id', '!=', null)->toArray(),
            'level' => $this->level,
            'requirements' => $this->requirements ? json_decode($this->requirements) : [],
            'will_learn' =>  $this->will_learn ? json_decode($this->will_learn) : [],
            'thumbnail' => $this->thumbnail ? Storage::disk('s3')->temporaryUrl('thumbnail-course/'.$this->id.'/'.$this->thumbnail, now()->addMinutes(5))  : 'https://s.udemycdn.com/course/750x422/placeholder.jpg',
            'language' => $this->language,
            'duration' => $this->duration,
            'duration_type' => $this->duration_type,
            'discount' => $this->discount ? $this->discount->percentage : null,
            'discount_end' => $this->discount ? $this->discount->getAttributes()['discount_end'] : null,
            'status' => $this->status,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
