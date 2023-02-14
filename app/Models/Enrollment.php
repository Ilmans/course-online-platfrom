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
        return \Carbon\Carbon::parse($value)->translatedFormat('d/M/Y');    
    }
    public function getCreatedAtAttribute($value)
    {
        // like 07 januari 2021
        return \Carbon\Carbon::parse($value)->translatedFormat('d/M/Y');    
    }

    public function course()
    {
        return $this->belongsTo(Course::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }


    public function scopeFilter($q,$request) {
         $q->when($request->search, function($query) use($request){
           $query->whereHas('course', function($query) use($request){
               $query->where('name', 'like', '%'.$request->search.'%');
           })-> orWhereHas('user', function($query) use($request){
               $query->where('first_name', 'like', '%'.$request->search.'%')
               ->orWhere('last_name', 'like', '%'.$request->search.'%')
               ->orWhere('email', 'like', '%'.$request->search.'%')->orWhere('username', 'like', '%'.$request->search.'%');
           });
        })->when($request->completed, function ($q) use ($request) {
                if($request->completed == 'all') {
                    return $q;
                } else if ($request->completed == 'completed') {
                    return $q->where('is_completed', 1);
                } else if ($request->completed == 'not_completed') {
                    return $q->where('is_completed', 0);
                }     
        });

    }
}
