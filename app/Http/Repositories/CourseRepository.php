<?php
namespace App\Http\Repositories;

use App\Http\Resources\CoursesResource;
use App\Models\Course;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Facades\Cache;

class CourseRepository
{
    public static function relationForShow($courseQuery): Builder
    {
      
        return $courseQuery
            ->with(['reviews', 'discount', 'instructor', 'categories'])
            ->withCount(['reviews', 'videos', 'students'])
            ->withSum('videos', 'duration');
    }
    public static function relationsForList($courseQuery): Builder
    {
        return $courseQuery
            ->with(['reviews', 'discount', 'instructor', 'categories'])
            ->withCount(['reviews', 'videos', 'students'])
            ->withSum('videos', 'duration');
    }
    public function popularCourses($row = 6)
    {

        return Cache::rememberForever('popularCourses', function () use ($row) {
            $courses = self::relationForShow(Course::published())
                ->orderBy('students_count', 'desc')
                ->orderBy('reviews_count', 'desc')
                ->take($row)->published()
                ->get();
            return CoursesResource::collection($courses);
        });
        // $courses = self::relationForShow(Course::published())
        //     ->orderBy('students_count', 'desc')
        //     ->orderBy('reviews_count', 'desc')
        //     ->take($row)
        //     ->get();
        // return CoursesResource::collection($courses);
    }
    public function similiarCourses($course)
    {
        $arrayTitle = explode(' ', $course->name);
      Cache::rememberForever('similiarCourses'.$course->id,function() use ($arrayTitle,$course){
       return CoursesResource::collection(self::relationsForList(Course::published())
            ->where('id', '!=', $course->id)
            ->where(function ($q) use ($arrayTitle) {
                foreach ($arrayTitle as $title) {
                    $q
                        ->where('name', 'like', '%' . $title . '%')
                        ->orWhere('details', 'like', '%' . $title . '%');
                }
            })
            ->whereHas('categories', function ($q) use ($course) {
                $q->whereIn('category_id', $course->categories->pluck('id'));
            })
            ->take(4)
            ->get());
        });
      //  return CoursesResource::collection($courses);
    }
    public function filterCourses($request, $course = null)
    {
        $query = $course ?? self::relationsForList(Course::published());
        // filter by keryword if exist
        $query->when($request->kw, function ($q) use ($request) {
            if ($q->where('name', 'like', '%' . $request->kw . '%')) {
                $q->where('name', 'like', '%' . $request->kw . '%');
            }
            $q->where('details', 'like', '%' . $request->kw . '%');
        });
        // filter by category if exist
        $query->when($request->category, function ($q) use ($request) {
            $q->whereHas('categories', function (Builder $q) use ($request) {
                $q->where('category_id', $request->category);
            });
        });
        // filter by subcategory if exist
        $query->when($request->subcategorie, function ($q) use ($request) {
            $q->whereHas('categories', function (Builder $q) use ($request) {
                $q->whereIn(
                    'category_id',
                    explode(',', $request->subcategorie)
                );
            });
        });
        // filter by level if exist
        $query->when($request->rating, function ($q) use ($request) {
            $q->whereHas('reviews', function ($q) use ($request) {
                $q->havingRaw('AVG(reviews.rating) >= ?', [$request->rating]);
            });
        });
        // filter by prices if exist
        $query->when($request->prices, function ($q) use ($request) {
            $request->prices == 'Free'
                ? $q->where('price', 0)
                : ($request->prices == 'Paid'
                    ? $q->where('price', '>', 0)
                    : '');
        });
        // filter by level if exist
        $query->when($request->levels, function ($q) use ($request) {
            if ($request->levels == 'All') {
                return $q;
            }
            $q->where('level', $request->levels);
        });
        return $query->published();
    }
    public function getDataFilters($request)
    {
        return CoursesResource::collection(
            $this->filterCourses($request)
                ->paginate(12)
                ->withQueryString()
        );
    }
    public function singleCourse($slug)
    {
      return  Cache::rememberForever('singleCourse'.$slug,function() use ($slug){
           return   self::relationForShow(Course::query())
            ->published()
            ->where('slug', $slug)
            ->firstOrFail();
        });
     
    }
    // more courses by instructor
    public function moreCoursesByInstructor($course)
    {
        return CoursesResource::collection(
            self::relationsForList($course)
                ->whereUserId($course->user_id)
                ->where('id', '!=', $course->id)
                ->published()
                ->take(4)
                ->get()
        );
    }

    // content video group by section
}

?>
