<?php 
namespace App\Services\Impl;

use App\Services\UserSettingService;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Intervention\Image\Facades\Image;

class UserSettingServiceImpl implements UserSettingService
{


  public function updateUserImage($request, $type) : void
  {
    $folder = $type == 'avatar' ? 'avatars' : 'covers';
    $file = $request->file($type);
    $column = $type == 'avatar' ? 'image' : 'cover';
    $oldImage = $request->user()->getAttributes()[$column];
  

    // delete old image
    if ($oldImage) {
     if(file_exists(public_path('uploads/' . $folder . '/' . $oldImage)))
        unlink(public_path('uploads/' . $folder . '/' . $oldImage));
    }
    $fileName = $request->user()->id . '-' . time() . '.' . $file->getClientOriginalExtension();
    $width  = $type == 'avatar' ? 300 : 2610;
    $height = $type == 'avatar' ? 300 : 700;

    Image::make($file)->resize($width, $height)->save(public_path('uploads/' . $folder . '/' . $fileName));
    $request->user()->update([$column => $fileName]);


  }

  public function updateUserPassword($request) : bool
  {
    // check if current password is correct
    if (!Hash::check($request->current_password, $request->user()->password)) {
      return false;
    }
      $request->user()->update(['password' => Hash::make($request->password)]);
      return true;
  }

  public function updateUserSocialLinks($request) : bool
  {
    $social_links = $request->user()->social_links ? json_decode($request->user()->social_links, true) : [];
    if ($request->facebook) {
      $social_links['facebook'] = $request->facebook;
    }
    if ($request->instagram) {
      $social_links['instagram'] = $request->instagram;
    }
    if ($request->website) {
      $social_links['website'] = $request->website;
    }
    $request->user()->update(['social_links' => $social_links]);
    return true;
  }
}

?>