<?php

namespace App\Http\Controllers\Instructor;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class PayoutController extends Controller
{
    public function index(Request $request){
        $payouts = $request->user()->payouts()->latest()->paginate(10)->withQueryString();
       // get 10 last history and distinct bank account number
        $tenLastHistory = $request->user()->payouts()->latest()->take(10)->get()->unique('bank_account_number');
        $balance = $request->user()->balance;
        return inertia('Instructor/Payouts',compact('payouts','tenLastHistory','balance'));
    }

    public function request(Request $request){
        $currentBalance = $request->user()->balance;
        if($request->user()->payouts()->whereIn('status',['pending','processing'])->exists()){
            return back()->with(['flash' => [
                'type' => 'error',
                'message' => __('Anda masih memiliki penarikan yang belum selesai')
            ]]);
        }
        $request->validate([
            'amount' => 'required|numeric|min:50000|',
            'from_history' => 'required_if:bank_name,null|required_if:bank_account_name,null|required_if:bank_account_number,null|exists:payouts,id,user_id,'.$request->user()->id,
            'bank_name' => 'required_if:from_history,null',
            'bank_account_name' => 'required_if:from_history,null',
            'bank_account_number' => 'required_if:from_history,null',
          
        ]);
        if ($request->amount > $currentBalance){
          throw ValidationException::withMessages([
              'amount' => __("Saldo anda tidak mencukupi untuk melakukan penarikan")
          ]);
         }
        
        if(!$request->from_history){
            $bakName = $request->bank_name;
            $bankAccountName = $request->bank_account_name;
            $bankAccountNumber = $request->bank_account_number;
        } else {
            $history = $request->user()->payouts()->select('bank_name','bank_account_name','bank_account_number')->whereId($request->from_history)->first();
            $bakName = $history->bank_name;
            $bankAccountName = $history->bank_account_name;
            $bankAccountNumber = $history->bank_account_number;
        }

        $user = $request->user();
        $user->balance -= $request->amount;
        $user->save();
        try {
            $fee = Setting::where('key','fee_withdraw')->first()->value;
        } catch (\Exception $e){
            $fee = 0;
        }
        $request->user()->payouts()->create([
            'amount' => $request->amount,
            'bank_name' => $bakName,
            'bank_type' => $bakName,
            'bank_account_name' => $bankAccountName,
            'status' => 'pending',
            'estimated_date' => now()->addDays(3)->format('Y-m-d H:i:s'),
            'fee' => $fee,
            'bank_account_number' => $bankAccountNumber,
        ]);

        return back()->with(['flash' => [
            'type' => 'success',
            'message' => __("Request penarikan saldo berhasil, silahkan tunggu konfirmasi dari admin")
        ]]);
    }
}
