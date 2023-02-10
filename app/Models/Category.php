<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Cache;

class Category extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'parent_id',
    ];


    public function children()
    {
        return $this->hasMany(Category::class, 'parent_id');
    }

    public function parent()
    {
        return $this->belongsTo(Category::class, 'parent_id');
    }

    public function courses()
    {
        return $this->belongsToMany(Course::class, 'course_categories');
    }

    // scope
    public function scopeCategory($query){
        return $query->where('parent_id', null);
    }
    public function scopeSubCategory($query){
        return $query->where('parent_id', '!=', null);
    }



    public static function boot()
    {
        parent::boot();
    //    delete cache categories when create or update category
        static::created(function ($category) {
            Cache::forget('categories');
        });
        static::updated(function ($category) {
            Cache::forget('categories');
        });
        static::deleted(function ($category) {
            Cache::forget('categories');
        });
    }

}
