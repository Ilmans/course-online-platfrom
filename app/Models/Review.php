<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Review extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'reviewable_id',
        'reviewable_type',
        'review',
        'rating',
    ];
   

    public function getPercentageRatingAttribute()
    {
        return $this->rating * 20;
    }



    public function reviewable()
    {
        return $this->morphTo();
    }

    public function course()
    {
        return $this->belongsTo(Course::class);
    }


    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function getUpdatedAtAttribute($value)
    {
        return \Carbon\Carbon::parse($value)->diffForHumans();
    }


    public static function boot()
    {
        parent::boot();

        static::created(function ($review) {
          //  $review->reviewable->updateRating();
        });

        static::updated(function ($review) {
           // $review->reviewable->updateRating();
        });

        static::deleted(function ($review) {
         //   $review->reviewable->updateRating();
        });
    }

    

    
}
