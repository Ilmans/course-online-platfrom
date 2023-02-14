<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Review;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ReviewController extends Controller
{
    public function index (Request $request)
    {
    
        $reviews =   Review::with('user')->with('reviewable')->filter($request)->latest()->paginate(10)->withQueryString();
       $filters = $request->all();
        return inertia('Admin/Reviews/Index',compact('reviews','filters'));
    }

    public function update (Request $request, Review $review)
    {
        $review->update($request->all());
        return back()->with(['flash' => [
            'message' => __("Berhasil mengubah review"),
            'type' => 'success'
        ]]);
    }

    public function destroy (Review $review)
    {
        $review->delete();
        return back()->with(['flash' => [
            'message' => __("Berhasil menghapus review"),
            'type' => 'success'
        ]]);
    }
}
