<?php

namespace App\Http\Repositories;

use App\Models\Category;
use Illuminate\Database\Eloquent\Collection;

class CourseCategoryRepository
{
    public function getCategoriesByCourses($request)
    {
        return Category::whereNull('parent_id')
            ->withCount([
                'courses' => function ($q) use ($request) {
                    app(CourseRepository::class)->filterCourses($request, $q);
                },
            ])
            ->whereHas('courses', function ($q) use ($request) {
                app(CourseRepository::class)->filterCourses($request, $q);
            })
            ->get();
    }
 
    public function getSubCategoriesByCourses($request,$categoryId) : Collection
    {
        return Category::where('parent_id',$categoryId)
            ->withCount([
                'courses' => function ($q) use ($request) {
                    app(CourseRepository::class)->filterCourses($request, $q);
                },
            ])
            ->whereHas('courses', function ($q) use ($request) {
                app(CourseRepository::class)->filterCourses($request, $q);
            })
            ->get();
    }

    public function getTotalDataForFilter($coursecollection,$courseBuilder) : array
    {
        $data = [
            'prices' => [
                'All' => 0,
                'Free' => 0,
                'Paid' => 0,
            ],
            'ratings' => [
                '1' => 0,
                '2' => 0,
                '3' => 0,
                '4' => 0,
                '5' => 0,
            ],
            'levels' => [
                'All' => 0,
                'Beginner' => 0,
                'Intermediate' => 0,
                'Advanced' => 0,
            ],
        ];

        $prices = $coursecollection->pluck('price')->toArray();
        $data['prices']['All'] = count($prices);
        $data['prices']['Free'] = count(array_filter($prices, function ($price) {
            return $price == 0;
        }));
        $data['prices']['Paid'] = count(array_filter($prices, function ($price) {
            return $price > 0;
        }));
       
        $levels = $coursecollection->pluck('level')->toArray();
        $data['levels']['All'] = count($levels);
        $data['levels']['Beginner'] = count(array_filter($levels, function ($level) {
            return $level == 'beginner';
        }));
        $data['levels']['Intermediate'] = count(array_filter($levels, function ($level) {
            return $level == 'intermediate';
        }));
        $data['levels']['Advanced'] = count(array_filter($levels, function ($level) {
            return $level == 'expert';
        }));

        //rating is from avg table reviews
    foreach (range(1, 5) as $i) {
    
    $count = $courseBuilder->whereHas('reviews', function ($q) use ($i) {
        $q->havingRaw('avg(rating) >= ?', [$i]);
    })->count();
    $data['ratings'][$i] = $count;


}

        return $data;

    }

    }



//     public function courseFilterData($filterredBuilder) : array
//     {
//         $data = [];
//         //    rating
//         $rating = [];
//         $data['prices'] = [
//             'All' => $total = $filterredBuilder->count(),
//             'Free' => $filterredBuilder->where('price', 0)->count(),
//             'Paid' => $filterredBuilder->where('price', '>', 0)->count(),
//         ];
     
//        $rating = [];
//        dd($filterredBuilder->toSql());
// foreach (range(1, 5) as $i) {
    
//     $count = $f->whereHas('reviews', function ($q) use ($i) {
//         $q->havingRaw('avg(rating) >= ?', [$i]);
//     })->count();
//     $rating[$i] = $count;
// }
// $data['rating'] = $rating;
// dd($data['rating']);

       
//         //    level
//           $countByLevel = $filterredBuilder
//             ->select('level', \DB::raw('count(*) as total'))
//             ->groupBy('level')
//             ->pluck('total', 'level')
//             ->toArray();
//         $data['levels'] = collect([
//             'All' => $total,
//             'Beginner' => $countByLevel['beginner'] ?? 0,
//             'Intermediate' => $countByLevel['intermediate'] ?? 0,
//             'Advanced' => $countByLevel['advanced'] ?? 0,
//         ]);

//         return $data;
//     }


   
// }
?>
