<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PageController extends Controller
{
     public function index(\App\Models\Page $page)
    {
        abort_if($page->status != 'published', 404);
        return inertia('Page', [
            'page' => $page,
        ]);
    }
    public function contactUs()
    {
        return inertia('ContactUs');
    }
}
