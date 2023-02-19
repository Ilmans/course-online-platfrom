<?php 


namespace App\Services\Impl;

use App\Models\Enrollment;
use App\Models\OrderHistory;
use App\Models\Setting;
use App\Services\CheckoutService;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class CheckoutServiceImpl implements CheckoutService {

      public function getSummaryPrice($course) : array
      {
          $fee =Setting::where('key','fee_checkout')->exists() ?Setting::where('key','fee_checkout')->first()->value : 0;
          $price = $course->price;
          $discount = $course->discount;
          $discountPrice = 0;
          $discountPercentage = 0;
          $totalPrice = 0;
          // check is discount available and discount_end is greater than now
          if ($discount && Carbon::now()->lessThan($discount->discount_end)) {
              $discountPercentage = $discount->percentage;
              $discountPrice = ($price * $discountPercentage) / 100;
              $totalPrice = $price - $discountPrice;
          } else {
              $totalPrice = $price;
          }
          return [
              'price' => $price,
              
              'discountPrice' => $price == 0 ? 0 : $discountPrice,
              'discountPercentage' => $price == 0 ? 0 : $discountPercentage, 
              'totalPrice' => $price == 0 ? 0 : $totalPrice + $fee,
              'fee' => $price == 0 ? 0 : $fee,
              'is_free' => $price == 0 ? true : false,
          ];
      }


      public function successPayment($userId,$orderId): void
       {

        DB::beginTransaction();
        try {
            $history = OrderHistory::whereOrderReference($orderId)->first();
            $history->status = 'success';
            $history->save();
            Enrollment::UpdateOrCreate([
                'user_id' => $userId,
                'course_id' => $history->course_id
            ],[
                'progress' => 0,
                'is_completed' => false,
            ]);

            DB::commit();
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::error($th->getMessage());
        }
          

      }
}