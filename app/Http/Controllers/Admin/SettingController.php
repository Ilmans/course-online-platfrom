<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

class SettingController extends Controller
{
    // page
    public function index (Request $request)
    {
        $settings = Setting::whereIn('group',['contact','general','social'])->get()->mapWithKeys(fn ($item) => [$item->key => $item->value])->toArray();
        return inertia('Admin/Settings/Index',compact('settings'));
    }
    public function thirdParty(Request $request){

        $settings = Setting::whereIn('group',['midtrans','aws','smpt','google'])->get()->mapWithKeys(fn ($item) => [$item->key => $item->value])->toArray();
        return inertia('Admin/Settings/ThirdParty',compact('settings'));
    }

    // action
    public function update(Request $request){
    
        $data = $request->validate([
            'site_name' => 'required|string|min:4|max:150',
            'site_description' => 'required|string|min:4|max:150',
            'site_email' => 'required|email',
            'site_phone' => 'required|string|min:4|max:150',
            'site_address' => 'required|string|min:4|max:150',
            'facebook' => 'nullable|url',
            'twitter' => 'nullable|url',
            'instagram' => 'nullable|url',
            'linkedin' => 'nullable|url',
            'new_site_logo' => 'nullable|image|mimes:jpeg,png,jpg,gif,svg|max:2048',
         ]);

         if($request->hasFile('new_site_logo')){
            $newname = time().'.'.$request->new_site_logo->extension();
            $site_logo = $request->file('new_site_logo')->storeAs('public/images/logo', $newname);
            $data['site_logo'] = $newname;
         }
         foreach($data as $key => $value){
            Setting::where('key',$key)->update(['value' => $value]);
         }
         Cache::forget('config');

            return redirect()->back()->with(['flash' => [
                'type' => 'success',
                'message' => __("Pengaturan berhasil diperbarui")
            ]]);

         
    }

    public function updateSettings(Request $request){
      
        try {
                foreach($request->except('_token') as $key => $value){
                    Setting::where('key',$key)->update(['value' => $value]);
                }
                Cache::forget('config');
                Cache::forget('midtranskey');
                Cache::forget('awskey');
                return redirect()->back()->with(['flash' => [
                    'type' => 'success',
                    'message' => __("Pengaturan berhasil diperbarui")
                ]]);
        } catch (\Throwable){
            return redirect()->back()->with(['flash' => [
                'type' => 'error',
                'message' => __("Terjadi Kesalahan saat mengupdate data")
            ]]);
        }
    }

    public function updateFeeCheckout(Request $request){
        $fee = $request->fee_checkout ?? 0;
        Setting::where('key','fee_checkout')->update(['value' => $fee]);

        return redirect()->back()->with(['flash' => [
            'type' => 'success',
            'message' => __("Fee di perbarui.")
        ]]);
    }
}
