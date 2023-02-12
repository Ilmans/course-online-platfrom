<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Enrollment extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'course_id',
        'progress',
        'is_completed',
       
    ];


    public function getUpdatedAtAttribute($value)
    {
        // like 07 januari 2021
        return \Carbon\Carbon::parse($value)->translatedFormat('d F Y');    
    }

    public function course()
    {
        return $this->belongsTo(Course::class);
    }
}
