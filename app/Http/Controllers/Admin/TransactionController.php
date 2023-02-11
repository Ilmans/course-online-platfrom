<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Enrollment;
use App\Models\OrderHistory;
use App\Services\CheckoutService;
use Illuminate\Http\Request;

class TransactionController extends Controller
{
    public function index(Request $request){

        $order_histories = OrderHistory::with(['course','user','seller'])->filter($request)->orderBy('id','desc')
        ->orderBy('created_at','desc')
        ->paginate($request->show ?? 10)
        ->withQueryString();
        $filters = $request->all();
        return inertia('Admin/Transaction/Index',compact('order_histories','filters'));
    }


    public function setStatus($id,$status,CheckoutService $checkoutService){
        try {
            $orderHistory = OrderHistory::find($id);
            if($status == 'success'){
                $checkoutService->successPayment($orderHistory->user_id,$orderHistory->order_reference);
            } else{
                $orderHistory->update(['status' => 'pending']);
                $enrollment = Enrollment::where('user_id',$orderHistory->user_id)->where('course_id',$orderHistory->course_id)->first();
                if($enrollment){
                    $enrollment->delete();
                }
            }
        } catch (\Throwable $th) {
            return back()->with(['flash' => ['type' => 'error','message' => __("Terjadi kesalahan ")]]);
        }
        return back()->with(['flash' => ['type' => 'success','message' => __("Status berhasil di ubah")]]);
    }


    public function destroy($id, Request $request){
        try {
            $orderHistory = OrderHistory::find($id);
            if($orderHistory->status == 'success'){
                return back()->with(['flash' => ['type' => 'warning','message' => __("Ubah status menjadi pending terlebih dahulu")]]);
            }
            $orderHistory->delete();
            return back()->with(['flash' => ['type' => 'success','message' => __("Data berhasil di hapus")]]);
        } catch (\Throwable $th) {
            return back()->with(['flash' => ['type' => 'error','message' => __("Terjadi kesalahan ")]]);
        }
    }
}
