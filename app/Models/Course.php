<?php

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Storage;

class Course extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'slug',
        'thumbnail',
        'details',
        'requirements',
        'about',
        'status',
        'message',
        'will_learn',
        'certificate',
        'is_published',
        'language',
        'level',
        'price',
        'user_id',
      
        'duration',
    ];

  

   
   // protected $with = ['reviews', 'instructor', 'videos', 'students' , 'categories' , 'discount'];
   

    // acessor
    // public function getRatingAttribute()
    // {
    //     $rating = $this->reviews->avg('rating');
    //    return $rating != null ? round($rating) : 0;

    // }

    
    public function getThumbnailAttribute($value)
    {

        // is url
        if (strpos($value, 'http') !== false) {
            return $value;
        }
        
        return $value ? Storage::disk('s3')->temporaryUrl('thumbnail-course/' . $this->id . '/' . $value , now()->addMinutes(75)) : null;
    }
    // end acessor


    
    // relation 
     public function instructor()
    {
        return $this->belongsTo(User::class , 'user_id');
    }

    public function user()
    {
        return $this->belongsTo(User::class , 'user_id');
    }

    public function videos ()
    {
        return $this->hasMany(Video::class);
    }

    public function reviews ()
    {
        return $this->morphMany(Review::class, 'reviewable');
    }
    public function categories()
    {
        return $this->belongsToMany(Category::class, 'course_categories');

    }
 
    public function students()
    {
        return $this->belongsToMany(User::class, 'enrollments');
    
    }
    // enrollments
    public function enrollments()
    {
        return $this->hasMany(Enrollment::class);
    }

    public function getUpdateAtAttribute()
    {
        return $this->updated_at->format('d/M/Y');
    }

    // discount
    public function discount()
    {
        return $this->hasOne(Discount::class);
    }
  

    // scope

    public function scopePopular($query)
    {
         return $query->withCount('students')->orderBy('students_count', 'desc');
     
    }

    public function scopePublished($query)
    {
        return $query->whereStatus('published');
    }
    public function scopeFree($query)
    {
        return $query->where('price', 0);
    }
    public function scopePaid($query)
    {
        return $query->where('price', '>', 0);
    }

    public function scopeByLevel($query, $level)
    {
        return $query->where('level', $level);
    }


    //
    public static function boot()
    {
        parent::boot();
        static::updated(function($course){
            if($course->status == 'published' ){
               
                Cache::forget('popularCourses');
                Cache::forget('similiarCourses'.$course->id);
                Cache::forget('singleCourse'.$course->id);
                Cache::forget('newestCourses');
            }
        });
    }
}
