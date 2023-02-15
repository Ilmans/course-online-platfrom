<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Payout;
use Illuminate\Http\Request;

class PayoutController extends Controller
{
    public function index(Request $request){


        $payouts = Payout::with('user');
        $payouts->when($request->search ,function ($query) use ($request){
            $query->where('bank_name','like','%'.$request->search.'%')
                ->orWhere('bank_account_name','like','%'.$request->search.'%')
                ->orWhere('bank_account_number','like','%'.$request->search.'%')
                ->orWhere('bank_type','like','%'.$request->search.'%')
                ->orWhere('amount','like','%'.$request->search.'%')
                ->orWhere('fee','like','%'.$request->search.'%')
                ->orWhere('estimated_date','like','%'.$request->search.'%')
                ->orWhere('status','like','%'.$request->search.'%')
            ->orWhereHas('user',function ($query) use ($request){
                $query->where('first_name','like','%'.$request->search.'%')
                    ->orWhere('last_name','like','%'.$request->search.'%')
                    ->orWhere('email','like','%'.$request->search.'%')
                    //username
                    ->orWhere('username','like','%'.$request->search.'%');
            });
        });
        $payouts->when($request->status ,function ($query) use ($request){
           
            if ($request->status == 'all'){
                return;
            } else {
                return $query->where('status',$request->status);
            }
        });
        $payouts = $payouts->latest()->paginate(10);
        $filters = $request->all();
        return inertia('Admin/Payouts/Index',compact('payouts','filters'));
    }


    public function setStatus(Payout $payout,Request $request){
      
        if(!$request->status){
            return back()->with(['flash' => ['type' => 'warning','message' => __('Terjadi kesalahan') ]]);
        }
        if($payout->status == $request->status){
            return back()->with(['flash' => ['type' => 'warning','message' => __('Status sudah berstatus '.$request->status) ]]);
        }
        $payout->update([
            'status' => $request->status
        ]);
        return back()->with(['flash' => ['type' => 'success','message' => __('Berhasil mengubah status') ]]);
    }

    public function destroy (Payout $payout){
        $payout->delete();
        return back()->with(['flash' => [
            'type' => 'success',
            'message' => __('Berhasil menghapus data')
        ]]);
    }
}
