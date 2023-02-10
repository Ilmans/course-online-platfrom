<?php 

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