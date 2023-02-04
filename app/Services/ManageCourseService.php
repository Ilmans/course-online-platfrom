<?php 

namespace App\Services;

use Illuminate\Http\RedirectResponse;

interface ManageCourseService
{
    public function store($request) : bool;

    public function storeThumbnail($request, $course) : string | null;

    public function updateBasics($data, $course) : void;

    public function storeVideo($request,$course) : array | bool;
}
?>