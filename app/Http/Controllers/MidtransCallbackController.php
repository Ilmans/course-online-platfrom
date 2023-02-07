<?php

namespace App\Http\Controllers;

use App\Models\OrderHistory;
use App\Services\CheckoutService;
use App\Services\MidtransService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Midtrans;
class MidtransCallbackController extends Controller
{
     public function index (MidtransService $midtransService,CheckoutService $checkoutService, Request $request){

        $notif = $midtransService->notif();

        $orderId = $notif->order_id;
        $transaction_status = $notif->transaction_status;
    //    try {
           
            $orderHistory = OrderHistory::where('order_reference',$orderId)->first();
         
        
            if(!$orderHistory){
                return;
            }
            if($orderHistory->status == 'success'){
                return;
            }
            if($transaction_status == 'settlement'){
                $checkoutService->successPayment($orderHistory->user_id, $orderId); 
            } else if ($transaction_status == 'deny' || $transaction_status == 'expire' || $transaction_status == 'cancel' || $transaction_status == 'failed'){
                $orderHistory->delete();
            }
        // } catch (\Throwable $th) {
        //     Log::error($th);
        // }
       
    }
}
