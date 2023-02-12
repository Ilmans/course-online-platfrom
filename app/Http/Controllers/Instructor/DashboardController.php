<?php

namespace App\Http\Controllers\Instructor;

use App\Http\Controllers\Controller;
use App\Models\Enrollment;
use App\Models\OrderHistory;
use App\Models\Review;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    
    public function index(Request $request)
    {
     $totalStudents = Enrollment::whereHas('course', function ($query) {
            $query->where('user_id', auth()->user()->id);
        })->selectRaw('count(distinct user_id) as total_students')->first()->total_students;

$reviews = Review::where(function ($query) {
            $query->whereHas('reviewable', function ($query) {
                $query->where('user_id', auth()->user()->id)->where('reviewable_type', 'App\Models\Course');
            })->orWhereHas('reviewable', function ($query) {
                $query->where('id', auth()->user()->id)->where('reviewable_type', 'App\Models\User');
            });
        })->select(
            DB::raw('count(*) as total_reviews'),
            DB::raw('avg(rating) as avg_rating'),
            'reviewable_type'
        )->groupBy('reviewable_type')->get();
    

$courseReviews = 0;
$instructorReviews = 0;
$courseAvgRating = 0;
$instructorAvgRating = 0;

foreach ($reviews as $review) {
    if ($review->reviewable_type === 'App\Models\Course') {
        $courseReviews = $review->total_reviews;
        $courseAvgRating = number_format($review->avg_rating, 1);
    } else {
        $instructorReviews = $review->total_reviews;
        $instructorAvgRating = number_format($review->avg_rating, 1);
    }
}

$income = OrderHistory::where('seller_id', auth()->user()->id)->first([
    DB::raw('SUM(price) as total_income'),
    DB::raw('COUNT(*) as total_orders')
]);

$summary = [
    'total_students' => $totalStudents,
    'course_reviews' => convertNumberToHuman($courseReviews),
    'instructor_reviews' => convertNumberToHuman($instructorReviews),
    'course_avg_rating' => $courseAvgRating,
    'instructor_avg_rating' => $instructorAvgRating,
    'total_income' => convertNumberToHuman($income->total_income),
    'total_orders' => $income->total_orders
];


    // for grafik
    $studentseachmonth = Enrollment::whereHas('course', function ($query) {
        $query->where('user_id', auth()->user()->id);
    })->selectRaw('count(distinct user_id) as total_students, MONTH(created_at) as month')->groupBy('month')->get();
    $revieweachmonth = Review::where(function ($query) {
        $query->whereHas('reviewable', function ($query) {
            $query->where('user_id', auth()->user()->id)->where('reviewable_type', 'App\Models\Course');
        })->orWhereHas('reviewable', function ($query) {
            $query->where('id', auth()->user()->id)->where('reviewable_type', 'App\Models\User');
        });
    })->select(
        DB::raw('count(*) as total_reviews'),
        DB::raw('avg(rating) as avg_rating'),
        'reviewable_type',
        DB::raw('MONTH(created_at) as month')
    )->groupBy('reviewable_type', 'month')->get();
    $incomeeachmonth = OrderHistory::where('seller_id', auth()->user()->id)->selectRaw('SUM(price) as total_income,count(*) as total_orders, MONTH(created_at) as month')->groupBy('month')->get();
    $grafik = [];
    for ($i = 1; $i <= 12; $i++) {
        $grafik['total_students'][$i] = 0;
        $grafik['ins_reviews'][$i] = 0;
        $grafik['course_reviews'][$i] = 0;
        $grafik['total_orders'][$i] = 0;
        $grafik['ins_avg_rating'][$i] = 0;
        $grafik['course_avg_rating'][$i] = 0;
        $grafik['total_income'][$i] = 0;
    }

    foreach ($studentseachmonth as $student) {
        $grafik['total_students'][$student->month] = $student->total_students;
    }

    foreach ($revieweachmonth as $review) {
        
        if ($review->reviewable_type == 'App\Models\Course') {
            $grafik['course_reviews'][$review->month] = $review->total_reviews;
            $grafik['course_avg_rating'][$review->month] = round($review->avg_rating);
        } else {
            $grafik['ins_reviews'][$review->month] = $review->total_reviews;
            $grafik['ins_avg_rating'][$review->month] = round($review->avg_rating);
        }
    }
    foreach ($incomeeachmonth as $income) {
        $grafik['total_income'][$income->month] = $income->total_income;
        $grafik['total_orders'][$income->month] = $income->total_orders;
    }
 
    
    




      

        
          //  dd($totalStudents);
        return inertia('Instructor/Dashboard',compact('summary','grafik'));
    }
}
