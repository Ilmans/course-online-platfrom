<?php 
namespace App\Services\Impl;

use App\Services\UserSettingService;
use Intervention\Image\Facades\Image;
class UserSettingServiceImpl implements UserSettingService
{


  public function updateUserImage($request, $type)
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
}

?>