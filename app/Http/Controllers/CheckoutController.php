<?php

namespace App\Http\Controllers;

use App\Http\Repositories\ActivityRepository;
use App\Models\Course;
use App\Models\Enrollment;
use App\Models\OrderHistory;
use App\Models\PaymentMethod;
use App\Services\CheckoutService;
use App\Services\MidtransService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class CheckoutController extends Controller
{

    protected $checkoutService;
    public function __construct(CheckoutService $checkoutService)
    {
        $this->checkoutService = $checkoutService;
    }
  
    public function index(Course $course,Request $request) 
    {
        $summary = $this->checkoutService->getSummaryPrice($course);
        $orderId = 'MP-' . rand(100000,999999);

        $snapToken = Inertia::lazy(function () use ($orderId,$summary) {
 try {
            $midtrans = new MidtransService();
          $snaptoken =  $summary['is_free'] ? null : $midtrans->getSnapToken($orderId,$summary['totalPrice']);
          return $snaptoken;
             } catch (\Throwable $th) {  
               
           return null;
        }
        });
       
        $data = $course->categories()->pluck('name')->implode(' ') . ' ' . $course->name;
        app(ActivityRepository::class)->save($request,'checkout',$data); 
        return inertia('User/Checkout/Checkout',compact('course','summary','snapToken','orderId'));
    }

    public function doPayment(Request $request) 
    {
        
        $course = Course::findOrfail($request->course_id);
        $data = $request->all();
        $data['seller_id'] = $course->user_id;
        $data['user_id'] = auth()->user()->id;
        $data['status'] =  $data['price'] == 0 ? 'success' : $data['status'];

        $data['payment_details'] = $data['payment_details'] != null ? json_encode($data['payment_details']) : null;
        $order_history = OrderHistory::create($data);
        if($data['status'] == 'success') {
            try {
                $this->checkoutService->successPayment($request->user()->id,$order_history->order_reference);
            } catch (\Throwable $th) {
                Log::error($th);
               return back()->with(['flash' => ['type' => 'error','message' => __("Terjadi kesalahan")]]);
            }
            return redirect()->route('student.courses')->with(['flash' => ['type' => 'success' , 'message' => __("Kursus berhasil di daftarkan. Selamat Belajar!")]]);
        }
        return redirect()->route('course.checkout.success', $order_history->id);
        
    }


    public function success($orderiD,Request $request){
      
       try {
      
            $order_history = OrderHistory::findOrFail($orderiD);
            abort_if($order_history->user_id != $request->user()->id, 404);
            if($order_history->status == 'success')
                return redirect()->route('student.courses')->with(['flash' => ['type' => 'success' , 'message' => __("Pembayaran berhasil di konfirmasi, Selamat Belajar!")]]
            );
            $bank_list = $order_history->payment_details == null ?  PaymentMethod::whereStatus('active')->get() : null;
          
        } catch (\Throwable $th) {
           abort(404);
       }
        return inertia('User/Checkout/Success',compact('order_history','bank_list'));
    }

    public function cancelPayment(OrderHistory $orderHistory,Request $request){
      
       
        if($orderHistory->status == 'success'){
              return redirect()->route('student.courses')->with(['flash' => ['type' => 'success' , 'message' => __("Pembayaran berhasil di konfirmasi, tidak bisa dihapus!")]]);
        }
        $orderHistory->delete();
        return redirect()->route('home')->with(['flash' => [
            'type' => 'success',
            'message' => __("Pembayaran berhasil di batalkan")
        ]]);
    }



}
