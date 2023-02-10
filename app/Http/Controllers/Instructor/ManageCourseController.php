<?php

namespace App\Http\Controllers\Instructor;

use App\Http\Controllers\Controller;
use App\Http\Repositories\VideoRepository;
use App\Http\Resources\ManageCourseResource;
use App\Models\Category;
use App\Models\Course;
use App\Services\ManageCourseService;
use App\Http\Requests\CourseValidationRules;
use Illuminate\Http\Request;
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

    public function contents (Course $course)
    {
        $contents = fn () => app()->make(VideoRepository::class)->formatVideosBySection(app()->make(VideoRepository::class)->getVideosByCourse($course->load(['videos']),'instructor'));
        $cours = fn () => ManageCourseResource::make($course->load(['categories','discount']));
          return inertia('Instructor/ManageCourse/Content' ,compact('cours','contents'));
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
        $course->update(['status' => 'pending']);
        return back()->with(['flash' => ['type' => 'success', 'message' => __('Berhasil meminta review kursus , silahkan tunggu konfirmasi dari admin')]]);
    }
}
