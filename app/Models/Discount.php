<?php

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Discount extends Model
{
    use HasFactory;

    protected $fillable = [
        'percentage',
        'discount_end',
        'course_id',
    ];


    public function getDiscountEndAttribute($value)
    {
       return Carbon::parse($value)->format('d M');
    }
    public function getCreatedAtAttribute($value)
    {
       return Carbon::parse($value)->format('d M');
    }

    public function course()
    {
        return $this->belongsTo(Course::class);
    }


    
}
