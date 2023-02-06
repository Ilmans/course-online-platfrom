<?php 


namespace  App\Services;
use Midtrans;
use Midtrans\Snap;
use Midtrans\Config;
   class MidtransService  {
       public  function  __construct() {
          Config::$serverKey = env('MIDTRANS_SERVER_KEY');
          Config::$isProduction =  env('MIDTRANS_IS_PRODUCTION');
          Config::$isSanitized =  env('MIDTRANS_IS_SANITIZED');
          Config::$is3ds =  env('MIDTRANS_IS_3DS');
       }
       public  function  getSnapToken($orderId, $amount) {
           $params =  array (
               'transaction_details'  =>  array (
                   'order_id'  =>  $orderId,
                   'gross_amount'  =>  ( int ) $amount,
              )
          );
           return  Snap::createTransaction($params)->token;
      }

      public function notif () {
            return new Midtrans\Notification();
      }
}


