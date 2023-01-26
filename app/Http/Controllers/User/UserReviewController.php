<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Models\Review;
use Illuminate\Http\Request;

class UserReviewController extends Controller
{
    public function store(Request $request)
    {
       if(!$request->rating || !$request->review){
           return back()->with('flash', ['type' => 'danger', 'message' => 'Rating and review are required']);
       }

       // update or create review
       Review::updateOrCreate(
           [
               'user_id' => auth()->user()->id,
               'reviewable_id' => $request->reviewable_id,
               'reviewable_type' => $request->reviewable_type,
           ],
           [
               'review' => $request->review,
               'rating' => $request->rating,
           ]
         );

         return back()->with('flash', ['type' => 'success', 'message' => 'Review submitted successfully']);
       
    }
}
