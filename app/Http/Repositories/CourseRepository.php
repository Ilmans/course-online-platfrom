<?php
namespace App\Http\Repositories;

use App\Http\Resources\CoursesResource;
use App\Models\Course;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Facades\DB;

class CourseRepository
{

    public static function relationForShow($courseQuery)  : Builder
    {
        return $courseQuery->with(['reviews','discount','instructor','categories','videos',])
            ->withCount(['reviews', 'videos', 'students'])
            ->withSum('videos', 'duration');      
    }
    public static function relationsForList($courseQuery) : Builder
    {
        return $courseQuery->with(['reviews','discount','instructor','categories',])
            ->withCount(['reviews', 'videos', 'students'])
            ->withSum('videos', 'duration');
    }

    public function popularCourses($row = 6)
    {
       $courses = self::relationForShow(Course::published())
            ->orderBy('reviews_count', 'desc')
            ->orderBy('students_count', 'desc')
            ->take($row)->get();
        
        return CoursesResource::collection($courses);

    }

    public function similiarCourses($course){
        // by name
        $arrayTitle = explode(' ', $course->name);
        $courses = self::relationsForList(Course::published())
            ->where('id', '!=', $course->id)
            ->where(function ($q) use ($arrayTitle) {
                foreach ($arrayTitle as $title) {
                    $q->where('name', 'like', '%' . $title . '%')
                        ->orWhere('details', 'like', '%' . $title . '%');
                }
            })->whereHas('categories', function ($q) use ($course) {
                $q->whereIn('category_id', $course->categories->pluck('id'));
            })->take(4)->get();
        
           return CoursesResource::collection($courses);
           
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
                :( $request->prices == 'Paid' ? $q->where('price', '>', 0) : '');
        });
        // filter by level if exist
        $query->when($request->levels, function ($q) use ($request) {
            $q->where('level', $request->levels);
        });

        return $query->published();
    }

    public function getDataFilters($request)
    {
        return CoursesResource::collection(
            $this->filterCourses($request)->paginate(12)->withQueryString()
        );
    }

    public function singleCourse($slug)
    {
        return self::relationForShow(Course::query())
            ->published()
            ->where('slug', $slug)
            ->firstOrFail();  
    }

    // more courses by instructor
    public function moreCoursesByInstructor($course)
    {
        return CoursesResource::collection(self::relationsForList($course)
            ->whereUserId($course->user_id)
            ->where('id', '!=', $course->id)
            ->published()
            ->take(4)
            ->get());
    }

   

    // content video group by section

    public function content($course)
    {
       
        return $course
            ->videos()
            ->select('section', 'id')
            ->groupBy('section')
            ->get()
            ->each(function ($item) use ($course) {
                $item->videos = $course
                    ->videos()
                    ->where('section', $item->section)
                    ->get();
                $item->duration = convertSecondsTohuman(
                    $item->videos->sum('duration')
                );
                $item->videos->each(function ($video) {
                    $video->duration = convertSecondsTohuman($video->duration);
                });
            });
    }
}

?>
