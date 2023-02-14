<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Enrollment;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ManageEnrollmentsController extends Controller
{
    
    public function index(Request $request){

        $enrollments = Enrollment::with(['course', 'user'])->filter($request)->latest()->paginate(10)->withQueryString();
       
        $filters = $request->all();
       
        return inertia ('Admin/Enrollments/Index',compact('enrollments','filters'));
    }


    public function toggleCompleted(Enrollment $enrollment)
    {
        $enrollment->is_completed = !$enrollment->is_completed;
      
        $enrollment->save();
       
        return back()->with('success', 'Enrollment status updated');
    }

    public function store(Request $request){
        if(!$request->users || !$request->course_id){
            return back()->with(['flash' => ['type' => 'error', 'message' => __("User dan kursus tidak boleh kosong")]]);
        }

        $users = User::whereIn('id', $request->users)->get();
        $course_id = $request->course_id;

        foreach($users as $user){
            $enrollment = Enrollment::where('user_id', $user->id)->where('course_id', $course_id)->first();
            if(!$enrollment){
                $enrollment = new Enrollment();
                $enrollment->user_id = $user->id;
                $enrollment->course_id = $course_id;
                $enrollment->is_completed = $request->is_completed ?? false;
                $enrollment->save();
            }
        }

        return back()->with(['flash' => ['type' => 'success', 'message' => __("Enrollment berhasil ditambahkan")]]);
    }


    public function destroy(Enrollment $enrollment)
    {
        $enrollment->delete();
        return back()->with(['flash' => ['type' => 'success', 'message' => __("Enrollment berhasil dihapus")]]);
    }
}
