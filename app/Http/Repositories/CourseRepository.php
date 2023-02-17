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
            ->with(['reviews', 'discount', 'instructor', 'categories','videos'])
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
       
      return Cache::rememberForever('similiarCourses'.$course->id,function() use ($course){
       return CoursesResource::collection(self::relationsForList(Course::published())
            ->where('id', '!=', $course->id)
            ->whereRaw("MATCH (name, details, about) AGAINST (? IN BOOLEAN MODE)", $course->name)
            ->orWhereHas('categories', function ($q) use ($course) {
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
            $words = strtolower($request->kw);
            $q->whereRaw("MATCH (name, details, about) AGAINST (? IN BOOLEAN MODE)", $words)->orWhereHas('categories', function ($query) use ($words) {
                $query->whereRaw("MATCH (name) AGAINST (? IN BOOLEAN MODE)", $words);
            })->orWhere('name', 'like', '%' . $words . '%')
                ->orWhere('details', 'like', '%' . $words . '%')
                ->orWhere('about', 'like', '%' . $words . '%');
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
       return 
            $this->filterCourses($request, $course)->published()
            ->orderBy('courses.id', 'desc')
                ->get();
        

       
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


    public function newestCourses ($limit = 8)
    {
        return CoursesResource::collection(
            self::relationsForList(Course::query())
                ->published()
                ->orderBy('courses.id', 'desc')
                ->take($limit)
                ->get()
        );
    }

   
  

    // content video group by section
}

?>
