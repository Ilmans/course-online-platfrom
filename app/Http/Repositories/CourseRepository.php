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
    public static function relationsForList($courseQuery)
    {
        return $courseQuery
            ->with(['reviews', 'discount', 'instructor', 'categories'])
            ->withCount(['reviews', 'videos', 'students'])
            ->withSum('videos', 'duration');
    }
    public function popularCourses($row = 6 , $course = null)
    {
        $course = $course != null ? $course : Course::query();

        return  CoursesResource::collection(self::relationsForList($course)
                ->orderBy('students_count', 'desc')
                ->orderBy('reviews_count', 'desc')
                ->take($row)->published()
                ->get());
       
    }
    public function similiarCourses($course)
    {
        $arrayTitle = explode(' ', $course->name);
      return Cache::rememberForever('similiarCourses'.$course->id,function() use ($arrayTitle,$course){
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
    public function filterCourses($request, $course = null) : Builder
    {
      
        $query = $course != null ? self::relationsForList($course) : self::relationsForList(Course::query());
        // filter by keryword if exist
        $query->when($request->kw, function ($q) use ($request) {
            $words = explode(' ', $request->kw);
            foreach ($words as $word) {
                $q->where('name', 'like', '%' . $word . '%')
                    ->orWhere('details', 'like', '%' . $word . '%');
                    
            }
        });
        // filter by level if exist
        $query->when($request->rating, function ($q) use ($request) {
            $q->whereHas('reviews', function ($q) use ($request) {
                $q->havingRaw('AVG(reviews.rating) >= ?', [$request->rating]);
            });
        });
    
        // filter by category if exist
        if( $request->user() && $request->user()->role == 'admin'){
          
            $query->when($request->categorie, function ($q) use ($request) {
              
                if($request->categorie == 'all'){
                    return $q;
                }
                $q->whereHas('categories', function (Builder $q) use ($request) {
                    $q->whereParentId(null)->where('category_id', $request->categorie);
                });
            });
        }
       
      // filter by subcategory if exist
        $query->when($request->subcategorie, function ($q) use ($request) {
            $q->whereHas('categories', function (Builder $q) use ($request) {
                $q->whereIn(
                    'category_id',
                    explode(',', $request->subcategorie)
                );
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
       
        // sort by
        // dd($query->withCount(['reviews'])->orderBy('reviews_count', 'desc')->take(4)->get());
        $query->when($request->sort, function ($q) use ($request) {
            
            if ($request->sort == 'newest') {
                return $q->orderBy('courses.id', 'desc');
            }
            if ($request->sort == 'price_low') {
                return $q->orderBy('price', 'asc');
            }
            if ($request->sort == 'price_high') {
                return $q->orderBy('price', 'desc');
            }
          
        });
     
        return $query;
    }
    public function getDataFilters($request , $course = null)
    {
       return CoursesResource::collection(
            $this->filterCourses($request, $course)->published()
            ->orderBy('courses.id', 'desc')
                ->paginate(12)
                ->withQueryString()
        );

       
    }
    public function singleCourse($slug , $onlyPublished = true)
    {
     
           $query = self::relationForShow(Course::query())
            ->where('slug', $slug);
            if($onlyPublished){
                $query->published();
            }

            return $query->firstOrFail();
           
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


    // get label course,, is best seller or top review or new

    public function getLabelCourse($course)
    {

        $label = [
            'icon' => '',
            'text' => '',
        ];
        $topReview = Course::whereHas('reviews', function ($q) {
            $q->havingRaw('AVG(reviews.rating) >= ?', [1]);
        })->withCount(['reviews'])->orderBy('reviews_count', 'desc')->take(5)->get();
        // find index course
        $index = $topReview->search(function ($item) use ($course) {
            return $item->id == $course->id;
        });
        if ($index !== false) {
            $label['icon'] = 'fa fa-star';
            $label['text'] = 'Top ' . ($index + 1) . ' Review';
            return $label;
        }
        // terlaris
        $bestSeller = Course::withCount(['students'])->orderBy('students_count', 'desc')->take(5)->get();
        // find index course
        $index = $bestSeller->search(function ($item) use ($course) {
            return $item->id == $course->id;
        });
        if ($index !== false) {
            $label['icon'] = 'fa fa-fire';
            $label['text'] = 'Best Seller';
            return $label;
        }
        //free
        if ($course->price == 0) {
            $label['icon'] = 'fa fa-tag';
            $label['text'] = 'Free';
            return $label;
        }
        
        // new
        if ($course->created_at->diffInDays(now()) <= 3) {
            $label['icon'] = 'fa fa-bolt';
            $label['text'] = 'New';
            return $label;
        }

        return null;
        
    }

   
  

    // content video group by section
}

?>
