<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Redis;
use Illuminate\Support\Facades\Storage;
use Laravel\Sanctum\HasApiTokens;
use Intervention\Image\Facades\Image;
class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'email',
        'first_name',
        'last_name',
        'username',
        'bio',
        'phone',
        'skills',
        'image',
        'social_links',
        'balance',
        'cover',
        'work_as',
        'role',
        'password',
        'sign'
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var array<int, string>
     */
    protected $hidden = [
        'password',
        'remember_token',

    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'email_verified_at' => 'datetime',
    ];

    public function courses()
    {
        return $this->hasMany(Course::class);
    }

    public function enrolledCourses()
    {
        return $this->belongsToMany(Course::class, 'enrollments')->withPivot(['progress','is_completed','created_at']);
    }

    public function orderHistories (){
        return $this->hasMany(OrderHistory::class);
    }

 

    public function reviews()
        {
            return $this->morphMany(Review::class, 'reviewable');
        }

   public function courseReviews()
    {
        return $this->hasMany(Review::class)->where('reviewable_type', Course::class);
    }
    // how to relate to students,, through enrollment tables who course_id is this user has
    public function students()
    {
        return $this->hasManyThrough(User::class, Enrollment::class, 'course_id', 'id', 'id', 'user_id')->distinct('enrollments.user_id');
    }
    public function wishlists()
    {
        return $this->hasMany(Wishlist::class);
    }
    public function payouts()
    {
        return $this->hasMany(Payout::class);
    }
    // relation to progress video
    public function progresVideos()
    {
        return $this->hasMany(ProgresVideos::class , 'user_id');
    }
  




    // getters
    
    public function getIsAdminAttribute()
    {
        return $this->role == 'admin';
    }
    public function getRatingAttribute()
    {
        $rating = $this->reviews->avg('rating');

        return round($rating, 1);

    }

    public function getNameAttribute()
    {
        return $this->first_name . ' ' . $this->last_name;
    }

    public function getBioAttribute($value)
    {
        return $value ?? '-';
    }
    public function getSkillsAttribute($value)
    {
        return is_array(json_decode($value)) ? implode(', ', json_decode($value)) : $value;
    }
    public function setSkillsAttribute($value)
    {
        $this->attributes['skills'] = json_encode(explode(',', $value));
    }
    public function getWorkAsAttribute($value)
    {
        return is_array(json_decode($value)) ? implode(', ', json_decode($value)) : $value;
    }
    public function setWorkAsAttribute($value)
    {
        $this->attributes['work_as'] = json_encode(explode(',', $value));
    }
    public function getImageAttribute($value)
    {
       try {
           return Image::make('uploads/avatars/' . $value)->encode('data-url')->encoded;
       } catch (\Exception $e) {
           return 'https://ui-avatars.com/api/?name=' . $this->name . '&color=7F9CF5&background=bdc3c7';
       }
       
     
    }
    public function getCoverAttribute($value)
    {
      try {

          return Image::make('uploads/covers/' . $value)->encode('data-url')->encoded;
      } catch (\Exception $e) {
        // dummy cover photo, low size and only fill blank space
          return 'https://source.unsplash.com/1920x1080/bdc3c7/?cover';
       } 
    
    }


    //  on update
    public static function boot()
    {
        parent::boot();

        static::updating(function ($user) {
           Cache::forget('user.' . $user->id);
        });
    }
}
