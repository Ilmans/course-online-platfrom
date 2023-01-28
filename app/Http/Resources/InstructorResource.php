<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\DB;

class InstructorResource extends JsonResource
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
            'name' => $this->name,
            'email' => $this->email,
            'image' => $this->image,
            'rating' => $this->rating,
            'total_reviews' => $this->reviews_count ?? 0,
            'total_students' => $this->students_count ?? 0,
            'total_courses' => $this->courses_count ?? 0,
            'bio' => $this->bio ?? '',
            'work_as' => $this->work_as ?? '',
            'social_links' => [
                'facebook' => $this->social_links ? json_decode($this->social_links)->facebook : '',
                'instagram' => $this->social_links ? json_decode($this->social_links)->instagram : '',
                'website' => $this->social_links ? json_decode($this->social_links)->website : '',
            ]



        ];
    }

  


    
}
