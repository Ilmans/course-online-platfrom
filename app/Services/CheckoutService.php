<?php 

namespace App\Services;

interface CheckoutService {

      public function getSummaryPrice($course) : array;

      public function successPayment($userId,$orderReference) : void;
}
?>