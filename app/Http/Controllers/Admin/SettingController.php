<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

class SettingController extends Controller
{
    public function index (Request $request)
    {
        $settings = Setting::whereIn('group',['contact','general','social','midtrans','transactions'])->get()->mapWithKeys(fn ($item) => [$item->key => $item->value])->toArray();
        return inertia('Admin/Settings',compact('settings'));
    }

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


    public function updateFeeCheckout(Request $request){
        $fee = $request->fee_checkout ?? 0;
        Setting::where('key','fee_checkout')->update(['value' => $fee]);

        return redirect()->back()->with(['flash' => [
            'type' => 'success',
            'message' => __("Fee di perbarui.")
        ]]);
    }
}
