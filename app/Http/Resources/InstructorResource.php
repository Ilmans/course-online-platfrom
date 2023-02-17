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
            'username' => $this->username ,
            'email' => $this->email,
            'image' => $this->image,
            'rating' => number_format($this->reviews->avg('rating'), 1) ?? 0,
            'total_reviews' => $this->reviews->count() ?? 0,
            'total_students' => $this->totalStudents() ?? 0,
            'total_courses' => $this->courses->count() ?? 0,
            'bio' => $this->bio ?? '',
            'work_as' => $this->work_as ?? '',
            'social_links' => [
                'facebook' => isset($this->social_links) && isset(json_decode($this->social_links)->facebook) ? json_decode($this->social_links)->facebook : null,
                'instagram' => isset($this->social_links) && isset(json_decode($this->social_links)->instagram) ? json_decode($this->social_links)->instagram : null,
                'website' => isset($this->social_links) && isset(json_decode($this->social_links)->website) ? json_decode($this->soscial_links)->website : null,
            ]



        ];
    }

    public function totalStudents()
    {
        return DB::table('enrollments')
            ->join('courses', 'enrollments.course_id', '=', 'courses.id')
            ->where('courses.user_id', $this->id)
            ->count();
    }

  


    
}
