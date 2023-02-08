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



    public function courseFilterData($filteredCollection,$filterredBuilder) : array
    {
        $data = [];
        //    rating
        $rating = [];
        for ($i = 1; $i <= 5; $i++) {
            $rating[$i] = $filterredBuilder->whereHas('reviews', function ($q) use ($i) {
                    $q->havingRaw('avg(rating) >= ?', [$i]);
                })->count();
        }
        $data['rating'] = $rating;
        //    price
        $total = $filteredCollection->total();
        $data['prices'] = fn() => [
            'All' => $total,
            'Free' => $filteredCollection->where('price', 0)->count(),
            'Paid' => $filteredCollection->where('price', '>', 0)->count(),
        ];
        //    level
          $countByLevel = $filterredBuilder
            ->select('level', \DB::raw('count(*) as total'))
            ->groupBy('level')
            ->pluck('total', 'level')
            ->toArray();
        $data['levels'] = collect([
            'All' => $total,
            'Beginner' => $countByLevel['beginner'] ?? 0,
            'Intermediate' => $countByLevel['intermediate'] ?? 0,
            'Advanced' => $countByLevel['advanced'] ?? 0,
        ]);

        return $data;
    }


   
}
?>
