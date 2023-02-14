<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\PaymentMethod;
use App\Models\Setting;
use Illuminate\Http\Request;

class PaymentSettingsController extends Controller
{
    public function index(Request $request){

        $payment_methods = PaymentMethod::latest()->paginate(10);
        $feeCheckout = Setting::where('key','fee_checkout')->exists() ? Setting::where('key','fee_checkout')->first()->value : 0;
        return inertia('Admin/Payments', compact('payment_methods','feeCheckout'));
    }

    public function store(Request $request){
        $request->validate([
            'bank_type' => 'required',
            'bank_name' => 'required',
            'bank_number' => 'required',
            'status' => 'required',
        ]);

        PaymentMethod::create($request->all());

        return redirect()->back()->with('flash', [
            'type' => 'success',
            'message' => __("Metode pembayaran berhasil ditambahkan")
        ]);
    }


    // toggle setstatus
    public function setStatus (Request $request, $id){
        $payment_method = PaymentMethod::findOrFail($id);
        $payment_method->status = $request->status;
        $payment_method->save();
        return redirect()->back()->with('flash', [
            'type' => 'success',
            'message' => __("Status metode pembayaran berhasil diubah")
        ]);
    }

    // delete
    public function destroy($id){
        $payment_method = PaymentMethod::findOrFail($id);
        $payment_method->delete();
        return redirect()->back()->with('flash', [
            'type' => 'success',
            'message' => __("Metode pembayaran berhasil dihapus")
        ]);
    }
}
