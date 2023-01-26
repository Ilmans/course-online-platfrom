<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProgresVideos extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'video_id',
        'course_id',
        'progress',
        'completed',
        'status',
    ];


    public function user ()
    {
        return $this->belongsTo(User::class);
    }

    public function video ()
    {
        return $this->belongsTo(Video::class);
    }
}
