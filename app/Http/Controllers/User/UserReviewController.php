<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Http\Repositories\ReviewRepository;
use App\Models\Course;
use App\Models\Review;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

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

     public function getReviews($id,$type)
    {
   
        $page = request()->page ?? 1;
        $data = $type == 'instructor' ? User::find($id) : Course::find($id);
        $cachename = $type . 'reviews' . $id . $page;
        $format = Cache::rememberForever($cachename, function () use ($data) {
            $reviews = $data->reviews()->with(['user'])->orderBy('rating','desc','review')->paginate(10);
           return  $reviews->map(function ($item){
                return [
                    'user' => [
                    'name' => $item->user->name,
                    'image' => $item->user->image,
                    ],
                    'rating' => $item->rating,
                    'review' => $item->review,
                    'created_at' => $item->created_at->diffForHumans(),
                ];
          
        });
        });
           $total = $data->reviews()->count();
        
        return response()->json([
            'message' => 'success',
            'total' => $total,
            'data' => $format
        ],200);


      
    }

    
   

}
