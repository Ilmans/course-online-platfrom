<?php 
/**
 * Copyright (c) 2023, [Ilman Sunanuddin]
 * [Ilman Sunanuddin] [ilmansunannudin2@gmail.com] [6282298859671]
 * All rights reserved.
 *
 * This source code is licensed under the [MIT] license found in the
 * LICENSE file in the root directory of this source tree.
 */

namespace  App\Services;

use App\Models\Setting;
use Illuminate\Support\Facades\Cache;
use Midtrans;
use Midtrans\Snap;
use Midtrans\Config;
   class MidtransService  {
       public  function  __construct() {
            $midtransSetting = Cache::rememberForever('midtranskey',function(){
                return Setting::where('group',  'midtrans' )->get()->mapWithKeys(fn($item) => [$item->key => $item->value])->toArray();
            }) ;

          
          Config::$serverKey = $midtransSetting['midtrans_server_key'];
          Config::$isProduction = $midtransSetting['midtrans_is_production'] == 'on' ? true : false;
          Config::$isSanitized =  env('MIDTRANS_IS_SANITIZED');
          Config::$is3ds = env('MIDTRANS_IS_3DS');
       }
       public  function  getSnapToken($orderId, $amount) {

      
           $params =  array (
               'transaction_details'  =>  array (
                   'order_id'  =>  $orderId,
                   'gross_amount'  =>  ( int ) $amount,
              )
          );
           $result =  Snap::createTransaction($params)->token;
              return  $result;
      }

      public function notif () {
            return new Midtrans\Notification();
      }
}


