<?php 

namespace App\Services;

use Illuminate\Http\RedirectResponse;

interface ManageCourseService
{
    public function store($request) : bool;
}
?>