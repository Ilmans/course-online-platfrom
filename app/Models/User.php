<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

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
        'cover',
        'work_as',
        'role',
        'password',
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

  public function students()
    {
        return $this->belongsToMany(User::class, 'enrollments');
    }

    public function reviews()
        {
            return $this->morphMany(Review::class, 'reviewable');
        }
    // relation to progress video
    public function progresVideos()
    {
        return $this->hasMany(ProgresVideos::class , 'user_id');
    }



    // getters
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
    public function getWorkAsAttribute($value)
    {
        return is_array(json_decode($value)) ? implode(', ', json_decode($value)) : $value;
    }
}
