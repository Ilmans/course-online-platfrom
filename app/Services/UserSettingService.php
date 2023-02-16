<?php 
/**
 * Copyright (c) 2023, [Ilman Sunanuddin]
 * [Ilman Sunanuddin] [ilmansunannudin2@gmail.com] [6282298859671]
 * All rights reserved.
 *
 * This source code is licensed under the [MIT] license found in the
 * LICENSE file in the root directory of this source tree.
 */
namespace App\Services;


interface UserSettingService
{
    public function updateUserImage($request, $type) : void;

    public function updateUserPassword($request) : bool;

    public function updateUserSocialLinks($request) : bool;

  

   
}
?>