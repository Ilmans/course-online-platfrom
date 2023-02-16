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

  

    public function getCreatedAtAttribute($value)
    {
        // return d m y
        return \Carbon\Carbon::parse($value)->format('d M Y');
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






    public function scopeFilter($reviews,$request){
               $reviews->when($request->type == 'course', function ($query) use ($request) {
            $query->where('reviewable_type', 'App\Models\Course');
            $query->when($request->destination, function ($query) use ($request) {
               return $query->WhereHasMorph('reviewable', 'App\Models\Course', function ($query) use ($request) {
                   return $query->where('name', 'like', '%' . $request->destination . '%')
                    ->orWhere('id', $request->destination);
                });
            });
        });

        $reviews->when($request->type == 'instructor', function ($query) use ($request) {
            $query->where('reviewable_type', 'App\Models\User');
            $query->when($request->destination, function ($query) use ($request) {
               return $query->WhereHasMorph('reviewable', 'App\Models\User', function ($query) use ($request) {
                   return $query->where('username', 'like', '%' . $request->destination . '%')
                   ->orWhere('first_name', 'like', '%' . $request->destination . '%')
                     ->orWhere('last_name', 'like', '%' . $request->destination . '%')
                     ->orWhere('email', 'like', '%' . $request->destination . '%')
                     ->orWhere('phone', $request->destination)
                    ->orWhere('id', $request->destination);
                });
            });
        });

        $reviews->when($request->rating , function ($query) use ($request) {
            $query->where('rating', $request->rating);
        });

        $reviews->when($request->rating , function ($query) use ($request) {
            $query->where('rating', $request->rating);
        });

        $reviews->when($request->search, function ($query) use ($request) {
             $query->orWhere('review', 'like', '%' . $request->search . '%')->
             orWhereHas('user', function ($query) use ($request) {
                 return $query->where('first_name', 'like', '%' . $request->search . '%')
                     ->orWhere('last_name', 'like', '%' . $request->search . '%')
                     ->orWhere('email', 'like', '%' . $request->search . '%')
                     ->orWhere('username', 'like', '%' . $request->search . '%');
             });
           
        });
    }

    

    
}
