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
        return $this->belongsTo(User::class)->select(['last_name','id','first_name','email','phone','username']);
    }

    public function seller (){
        return $this->belongsTo(User::class,'seller_id')->select(['last_name','id','first_name','email','phone','username']);
    }

    public function getCreatedAtAttribute($value){

    return Carbon::parse($value)->format('F d, Y');
    }


    public function scopeFilter($query ,$request){
        $query->when($request->search, function ($q) use($request){
            return $q->whereHas('user', function ($q) use($request){
                return $q->where('first_name','like','%'.$request->search.'%')
                    ->orWhere('last_name','like','%'.$request->search.'%')
                    ->orWhere('email','like','%'.$request->search.'%')
                    ->orWhere('username','like','%'.$request->search.'%');
            })->orWhereHas('course', function ($q) use($request){
                return $q->where('name','like','%'.$request->search.'%');
            })->orWhere('order_reference','like','%'.$request->search.'%');
        });
        $query->when($request->status , function($q) use($request){
            if($request->status == 'all'){
                return $q;
            }
            return $q->where('status',$request->status);
        });
    }
}
