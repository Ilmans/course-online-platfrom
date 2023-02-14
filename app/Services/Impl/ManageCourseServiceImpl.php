<?php 


namespace App\Services\Impl;

use App\Models\Video;
use App\Services\ManageCourseService;
use Illuminate\Support\Facades\Storage;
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
          $store = $request->file('thumbnail')->storeAs('thumbnail-course/'. $course->id ,$namefile,'s3');
          if ($store) {
            return $namefile;
          }
          throw new \Exception('Gagal mengunggah gambar');
        }
      return null;
    }

    public function updateBasics($data, $course) : void
    {
    
      if (array_key_exists('requirements',$data)) $data['requirements'] = json_encode($data['requirements']);
      if (array_key_exists('will_learn',$data))$data['will_learn'] = json_encode($data['will_learn']);
       
        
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
          $data['slug'] = Str::slug($data['name']);
          array_push($data['categories'],$data['category']);
          $course->update($data);
          $course->categories()->sync($data['categories']);
    }

    
    // contents
    public function storeVideo($request,$course) : Video
    {
        $video = $request->file('video');
        $videoname = Str::slug($request->title) . '.' . $video->getClientOriginalExtension();
        $video->storeAs('video-courses/' . $course->id , $videoname,'s3');
        $is_preview = $request->order_num == 1 ? true : false;
          $uploaded = $course->videos()->updateOrCreate([
            'section' => $request->section,
            'order_num' => $request->order_num,
        ],[
            'title' => $request->title,
            'slug' => Str::slug($request->title),
            'status' => 'new',
            'url' => $videoname,
            'is_preview' => $is_preview,
            'description' => $request->description,
            'duration' => $request->duration,
        ]);

        $status = $course->status == 'published' ? 'pending' : $course->status;
        $course->status = $status;
        $course->duration += $request->duration;
        $course->save();

        return $uploaded;
    }


      public function deleteVideo($video,$ispermanent = false) : void
  {
        if($ispermanent){
            $namefile = $video->getRawOriginal('url');
            Storage::disk('s3')->delete('video-courses/' . $video->course_id . '/' . $namefile);
            $video->delete();
        }else{
            $video->status = 'deleted';
            $video->save();
        }
      
  }



  }

?>