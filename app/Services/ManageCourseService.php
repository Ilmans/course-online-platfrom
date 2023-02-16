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

use App\Models\Video;
use Illuminate\Http\RedirectResponse;

interface ManageCourseService
{
    public function store($request) : bool;

    public function storeThumbnail($request, $course) : string | null;

    public function updateBasics($data, $course) : void;

    public function storeVideo($request,$course) : Video;

    public function deleteVideo($video) : void;

   

}
?>