<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Video extends Model
{
    use HasFactory;

    protected $fillable = [
        'course_id',
        
        'slug',
        'status',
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

    public function getUrlAttribute($value)
    {
        if($value = 'demovideo.mp4'){
        
            $url = url('assets/videodemo/' . $value);
            
            return $url;
        }
        if($value != null){
            return Storage::disk('s3')->temporaryUrl('video-courses/' . $this->course_id .  '/' . $value , now()->addMinutes(5));
        }
        
    }

  

    


  
}
