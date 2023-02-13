<?php

namespace App\Http\Repositories;

use App\Http\Resources\CoursesResource;
use App\Models\Activity;
use App\Models\Course;
use App\Models\Enrollment;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

class LogicCoursesRepository
{
    protected $courseRepository;
    protected $activityRepository;
    public function __construct(
        CourseRepository $courseRepository,
        ActivityRepository $activityRepository
    ) {
        $this->courseRepository = $courseRepository;
        $this->activityRepository = $activityRepository;
    }

    public function coursesByUserSearch($request)
    {
        if (!$request->user()) {
            return null;
        }
        return Cache::remember(
            'most_searched_courses . $request->user()->id',
            60 * 60,
            function () use ($request) {
                $datasearc = $this->activityRepository->getActivities(
                    $request,
                    'search'
                );
                if ($datasearc->count() == 0) {
                    return null;
                }
                $usersearch_for_display = $datasearc->first();

                $courses = $this->getCourseByWords($datasearc->toArray());
                if ($courses == null) {
                    return null;
                }
                return compact('courses', 'usersearch_for_display');
            }
        );
    }
    public function recomendedCourses($request)
    {
        return Cache::remember(
            'recomendedCourses . $request->user()->id',
            60 * 60,
            function () use ($request) {
                $data = [];
                if (!$request->user()) {
                    return null;
                }
                $viewActivity = $this->activityRepository->getActivities(
                    $request,
                    'view'
                );
                $checkout = $this->activityRepository->getActivities(
                    $request,
                    'checkout'
                );
                $searchactivity = $this->activityRepository
                    ->getActivities($request, 'search')
                    ->first();
                if (
                    $viewActivity->count() == 0 &&
                    $checkout->count() == 0 &&
                    $searchactivity == null
                ) {
                    return null;
                }
                $data = array_merge(
                    $viewActivity->toArray(),
                    $checkout->toArray(),
                    [$searchactivity]
                );
                $lastboughtifexists = '';
                if (
                    $request
                        ->user()
                        ->enrolledCourses()
                        ->exists()
                ) {
                    $courses = $request
                        ->user()
                        ->enrolledCourses()
                        ->orderBy('progress', 'desc')
                        ->first();
                    $lastboughtifexists =
                        $courses->name .
                        ' ' .
                        $courses->categories->pluck('name')->implode(' ');
                    $data[] = $lastboughtifexists;
                }
                $courses = $this->getCourseByWords($data);
                if ($courses == null) {
                    return null;
                }
                return $courses;
            }
        );
    }

    public function getCourseByWords($data)
    {
        $words = implode(' ', $data);

        $words = strtolower($words);
        $courses = Course::whereRaw(
            'MATCH (name, details, about) AGAINST (? IN BOOLEAN MODE)',
            $words
        )->orWhereHas('categories', function ($query) use ($words) {
            $query->whereRaw(
                'MATCH (name) AGAINST (? IN BOOLEAN MODE)',
                $words
            );
        });

        $courses = $this->courseRepository
            ->relationsForList($courses)
            ->orderBy('students_count', 'desc')
            ->orderBy('reviews_count', 'desc')
            ->published()
            ->take(10)
            ->get();

        if ($courses->count() < 4) {
            return null;
        }

        return CoursesResource::collection($courses);
    }
}

?>
