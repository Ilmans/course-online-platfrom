<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Services\UserSettingService;
use Illuminate\Http\Request;

class UserSettingController extends Controller
{
    
    protected $userSettingService;
    public function __construct(UserSettingService $userSettingService)
    {
        $this->userSettingService = $userSettingService;
    }


  
    public function updateAvatar (Request $request) {
        try {
            $this->userSettingService->updateUserImage($request, 'avatar');
        } catch (\Throwable $th) {
            return back()->with(['flash' => ['type' => 'danger', 'message' => __('Terjadi kesalahan saat mengunggah avatar')]]);
        }
        return back()->with(['flash' => ['type' => 'success', 'message' => __("Avatar berhasil di perbarui")]]);
    }

    public function updateCover (Request $request) {
        try {
            $this->userSettingService->updateUserImage($request, 'cover');
        } catch (\Throwable $th) {
            return back()->with(['flash' => ['type' => 'danger', 'message' => __('Terjadi kesalahan saat mengunggah cover')]]);
        }
        return back()->with(['flash' => ['type' => 'success', 'message' => __("Cover berhasil di perbarui")]]);
    }
}
