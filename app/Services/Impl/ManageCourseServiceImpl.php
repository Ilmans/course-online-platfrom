<?php 


namespace App\Services\Impl;

use App\Services\ManageCourseService;
use Illuminate\Support\Str;

class ManageCourseServiceImpl implements ManageCourseService
{
    public function store($request) : bool 
    {
        if($request->user()->courses()->whereStatus('draft')->count() > 3){
            return false;
        }
        $request->user()->courses()->create([
          'name' => $request->name,
          'slug' => Str::slug($request->name),
        ]);
        return true;
    }



    public function storeThumbnail($request, $course) :  string | null
    {
        if($request->hasFile('thumbnail')){
          $namefile = date('YmdHis').'-'.$request->thumbnail->getClientOriginalName();
          $store = $request->file('thumbnail')->storeAs('thumbnail-course/'. $course->id,$namefile,'s3');
          if ($store) {
            return $namefile;
          }
          throw new \Exception('Gagal mengunggah gambar');
        }
      return null;
    }

    public function updateBasics($data, $course) : void
    {
        $request['requirements'] = $data['requirements'] ? json_encode($data['requirements']) : null;
        $request['will_learn'] = $data['will_learn'] ? json_encode($data['will_learn']) : null;
        // set discount if discount is null
        if($data['discount'] != null){
            $course->discount()->updateOrCreate([
                'course_id' => $course->id,
            ],[
                'percentage' => $data['discount'],
                'discount_end' => $data['discount_end']
            ]);
          }
          $data['categories'] = collect($data['subcategories'])->map(function($subcategory){
            return $subcategory['id'];
          })->toArray();
          array_push($data['categories'],$data['category']);
          $course->update($data);
          $course->categories()->sync($data['categories']);
    }



  }

?>