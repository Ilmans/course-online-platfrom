<?php

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class OrderHistory extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'course_id',
        'seller_id',
        'tax',
        'order_id',
        'payment_details',
        'order_reference',
        'price',
        'status',
    ];


    public function course (){
        return $this->belongsTo(Course::class)->select(['name','slug','id']);
    }

    public function user (){
        return $this->belongsTo(User::class)->select(['last_name','id','first_name','email','phone']);
    }

    public function getCreatedAtAttribute($value){

    return Carbon::parse($value)->format('F d, Y');
    }
}
