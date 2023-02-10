<?php

namespace App\Http\Controllers\Instructor;

use App\Http\Controllers\Controller;
use App\Http\Repositories\VideoRepository;
use App\Http\Resources\ManageCourseResource;
use App\Models\Category;
use App\Models\Course;
use App\Services\ManageCourseService;
use App\Http\Requests\CourseValidationRules;
use App\Models\Video;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;

class ManageCourseController extends Controller
{

    private $manageCourseService;
    public function __construct(ManageCourseService $manageCourseService)
    {
        
        $this->manageCourseService = $manageCourseService;
    }
    //  store temporary course
    public function store(Request $request){
        $request->validate(['name' => 'required']);
        if($this->manageCourseService->store($request)){
            return redirect()->route('instructor.courses');
        }
        return back()->with('error', 'You can only create 3 courses');
    }
    // 
  //  page manage course 
    public function basics(Course $course){
        $course = fn () => ManageCourseResource::make($course->load(['categories','discount']));
        $categories = Category::with('children')->whereNull('parent_id')->get();
        return inertia('Instructor/ManageCourse/Basic', compact('course','categories'));
    }
    // 
    // page manage course content
    public function contents (Course $course)
    {
        $contents = fn () => app()->make(VideoRepository::class)->formatVideosBySection(app()->make(VideoRepository::class)->getVideosByCourse($course->load(['videos']),'instructor'));
        $cours = fn () => ManageCourseResource::make($course->load(['categories','discount']));
         return inertia('Instructor/ManageCourse/Content' ,compact('cours','contents'));
    }
    // page manage course settings
    public function settings (Course $course)
    {
        $course = fn () => ManageCourseResource::make($course->load(['categories','discount']));
        $categories = Category::with('children')->whereNull('parent_id')->get();
        return inertia('Instructor/ManageCourse/Settings', compact('course','categories'));
    }
   
    // action update basics
    public function updateBasics (Course $course,Request $request) 
    {
     
        $validator = Validator::make($request->all(),CourseValidationRules::rules());
        if($validator->fails()){
            return back()->with(['flash' => ['type' => 'error', 'message' => __('Gagal menyimpan data,periksa kembali data yang anda masukkan')]])->withErrors($validator)->withInput();
        }
        $data = $request->all();
        try {
            $store = $this->manageCourseService->storeThumbnail($request, $course);
          
            $data['thumbnail'] = $store != null ? $store : $course->getRawOriginal('thumbnail');
         
       } catch (\Throwable $th) {
              return back()->with(['flash' => ['type' => 'error', 'message' => __('Kesalahan saat mengunggah gambar,periksa kembali data yang anda masukkan')]]);
       }
        $request['requirements'] = $request->requirements ? json_encode($request->requirements) : null;
        $request['will_learn'] = $request->will_learn ? json_encode($request->will_learn) : null;
        $this->manageCourseService->updateBasics($data, $course);
        return back()->with(['flash' => ['type' => 'success', 'message' => __('Berhasil menyimpan kursus')]]);
    }


    public function requestReview (Course $course, Request $request)
    {
        if($course->videos()->count() < 2){
            return back()->with(['flash' => ['type' => 'error', 'message' => __('Kursus harus memiliki minimal 3 video')]]);
        }
        if($course->status == 'pending'){
            return back()->with(['flash' => ['type' => 'error', 'message' => __('Kursus sedang dalam proses review')]]);
        }
        if($course->status == 'published'){
            return back()->with(['flash' => ['type' => 'error', 'message' => __('Kursus sudah dipublikasikan')]]);
        }
        // check cache last reject if exist
        if(Cache::has('rejected-course-'.$course->id)){
                return back()->with(['flash' => ['type' => 'error', 'message' => __('Kursus tidak dapat diajukan ulang karena tidak ada perubahan dari penolakan sebelumnya')]]);
        }
        $course->update(['status' => 'pending']);
        return back()->with(['flash' => ['type' => 'success', 'message' => __('Berhasil meminta review kursus , silahkan tunggu konfirmasi dari admin')]]);
    }


    public function unpublish (Course $course)
    {
      
        $course->update(['status' => 'draft' , 'message' => null]);
        return back()->with(['flash' => ['type' => 'success', 'message' => __('Berhasil mengubah status kursus menjadi draft')]]);
    }

    public function destroy (Course $course,Request $request){
        // deny if course has enrolled student
        if($course->enrollments()->count() > 0){
            return back()->with(['flash' => ['type' => 'error', 'message' => __('Kursus tidak dapat dihapus karena sudah memiliki peserta,silahkan Unpublish/Draftkan kursus anda jika tidak ingin di tampilkan')]]);
        }
        Storage::disk('s3')->deleteDirectory('video-courses/'.$course->id);
        $course->forceDelete();
        return redirect()->route('instructor.courses')->with(['flash' => ['type' => 'success', 'message' => __('Berhasil menghapus kursus')]]);

    }
}
