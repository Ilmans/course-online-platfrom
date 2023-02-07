<?php 
namespace App\Services;


interface UserSettingService
{
    public function updateUserImage($request, $type) : void;

    public function updateUserPassword($request) : bool;

    public function updateUserSocialLinks($request) : bool;

  

   
}
?>