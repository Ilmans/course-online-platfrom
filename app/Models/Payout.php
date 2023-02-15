<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Payout extends Model
{
    use HasFactory;

    protected $fillable = [
        'bank_name',
        'bank_account_name',
        'bank_account_number',
        'bank_type',
        'amount',
        'fee',
        'estimated_date',
        'status',
        'user_id'


    ];
}
