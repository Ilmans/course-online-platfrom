<?php

namespace App\Http\Controllers;

use App\Models\OrderHistory;
use Illuminate\Http\Request;

class DownloadablePageController extends Controller
{
    public function invoice (OrderHistory $orderHistory, Request $request){
         $orderHistory = $orderHistory->load('course','user');
         return view('page.invoice',compact('orderHistory'));
    }
}
