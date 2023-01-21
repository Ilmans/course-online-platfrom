<?php

namespace App\Http\Repositories;

use App\Models\Category;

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

    public function getSubCategoriesByCourses($request)
    {
        return Category::whereNotNull('parent_id')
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
}
?>
