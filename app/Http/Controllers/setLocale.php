<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class setLocale extends Controller
{
    public function __invoke(Request $request)
    {
        session()->put('locale', $request->locale);

        return back();
    }
}
