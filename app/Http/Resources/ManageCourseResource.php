<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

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
            'discount' => $this->discount,
            'discount_price' => $this->discount_price,
            'category_id' => $this->categories->where('parent_id', null)->first()->id ?? null,
            'subcategories' => $this->categories->where('parent_id', '!=', null)->toArray(),
            'level' => $this->level,
            'requirements' => json_decode($this->requirements),
            'language' => $this->language,
            'duration' => $this->duration,
            'duration_type' => $this->duration_type,
            'status' => $this->status,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
