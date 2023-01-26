<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Http\Repositories\ReviewRepository;
use App\Models\Review;
use Illuminate\Http\Request;

class UserReviewController extends Controller
{
    protected $reviewRepository;
    public function __construct(ReviewRepository $reviewRepository)
    {
        $this->reviewRepository = $reviewRepository;
    }
 
    public function store(Request $request)
    {
       if(!$request->rating || !$request->review){
           return back()->with('flash', ['type' => 'danger', 'message' => 'Rating and review are required']);
       }
         $this->reviewRepository->storeReview($request->reviewable_type,$request->reviewable_id,$request->review,$request->rating);
         return back()->with('flash', ['type' => 'success', 'message' => 'Review submitted successfully']);
       
    }
}
