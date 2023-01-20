<?php
namespace App\Http\Repositories;

use App\Http\Resources\CoursesResource;
use App\Models\Course;

class CourseRepository
{
    public function popularCourses()
    {
        $query = Course::published()
            ->popular()
            ->take(6)
            ->get();
        return CoursesResource::collection($query);
    }

    public function filterCourses($request,$course = null)
    {
        

        $query = $course ?? Course::published();
        $query->when($request->kw,function($q) use ($request){
        if($q->where('name','like','%'.$request->kw.'%')){
                $q->where('name','like','%'.$request->kw.'%');
            }
               $q->where('details','like','%'.$request->kw.'%');
           
        });
        $query->when($request->category,function($q) use ($request){
            $q->whereHas('categories',function($q) use ($request){
                $q->where('categories.id',$request->category)->whereNull('parent_id');
            });
        });
        $query->when($request->subcategorie,function($q) use ($request){
            $q->whereHas('categories',function($q) use ($request){
                $q->whereIn('categories.id', explode(',',$request->subcategorie))->whereNotNull('parent_id');
            });
        });
        $query->when($request->rating,function($q) use ($request){
            $q->whereHas('reviews',function($q) use ($request){
                $q->where('rating', '>=', $request->rating);
            });
        });


      
        
        return $query;
    }

    public function getDataFilters($request,$query = null)
    {
        return CoursesResource::collection($this->filterCourses($request,$query)->paginate(12));
    }

    public function singleCourse($course)
    {
        return new CoursesResource($course);
    }

    // more courses by instructor
    public function moreCourses($course)
    {
        return CoursesResource::collection(
            $course->instructor
                ->courses()
                ->published()
                ->popular()
                ->where('id', '!=', $course->id)
                ->take(2)
                ->get()
        );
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
