<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Video extends Model
{
    use HasFactory;

    protected $fillable = [
        'course_id',
        
        'slug',
        'title',
        'description',
        'url',
        'course_id',
        'section',
        'order_num',
        'is_preview',
        'duration',
    ];

    public function course ()
    {
        return $this->belongsTo(Course::class);
    }

    public function progress ()
    {
        return $this->hasMany(ProgresVideos::class);
    }

    


  
}
