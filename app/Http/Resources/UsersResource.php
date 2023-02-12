<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class UsersResource extends JsonResource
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
            'first_name' => $this->first_name,
            'last_name' => $this->last_name,
            'name' => $this->name,
            'username' => $this->username,
            'email' => $this->email,
            'phone' => $this->phone,
            'balance' => $this->balance,
            'work_as' => $this->work_as,
            'skills' => $this->skills,
            'summary' => [
                    'enrolled_courses_count' => $this->enrolled_courses_count,
                    'courses_count' => $this->courses_count,
                    'reviews_count' => $this->reviews_count,
                    'course_reviews_count' => $this->course_reviews_count,
                    'avg_reviews' => $this->reviews->avg('rating'),
                    'avg_course_reviews' => $this->courseReviews->avg('rating'),
                    'students_count' => $this->students_count,
            ],
            'bio' => $this->bio,
            'role' => $this->role,
            'image' => $this->image,
            'cover' => $this->cover,
            'email_verified_at' => $this->email_verified_at,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
            'social_links' => $this->social_links,
        ];
    }
}
