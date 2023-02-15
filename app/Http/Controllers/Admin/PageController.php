<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Page;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Str;
class PageController extends Controller
{
    public function index(Request $request)
    {

        $pages = Page::orderBy('created_at','desc')->get();
        return inertia('Admin/Pages/Index',compact('pages'));
    }

    public function create(Request $request)
    {
        return inertia('Admin/Pages/Create');
    }

    public function store(Request $request){
        $request->validate([
            'title' => 'required|string|min:4|unique:pages',
            'subtitle' => 'nullable|string|min:4',
            'status' => 'required|string|in:draft,published',
            'details' => 'required|string|min:4',
        ]);

        Page::create([
            'title' => $request->title,
            'slug' =>  Str::slug($request->title),
            'subtitle' => $request->subtitle,
            'details' => $request->details,
            'status' => $request->status,
        ]);
Cache::forget('pagesGlobal');
        return redirect()->route('admin.pages')->with(['flash' => [
            'type' => 'success',
            'message' => __("Halaman berhasil dibuat")
        ]]);
    }


    public function edit(Request $request, $id)
    {
        $page = Page::findOrFail($id);
        return inertia('Admin/Pages/Edit',compact('page'));
    }

    public function update(Request $request, $id){
        $page = Page::findOrFail($id);
        $request->validate([
            'title' => 'required|string|min:4|unique:pages,title,'.$page->id,
            'subtitle' => 'nullable|string|min:4',
            'status' => 'required|string|in:draft,published',
            'details' => 'required|string|min:4',
        ]);

        $page->update([
            'title' => $request->title,
            'slug' =>  Str::slug($request->title),
            'subtitle' => $request->subtitle,
            'details' => $request->details,
            'status' => $request->status,
        ]);

        Cache::forget('pagesGlobal');
        return back()->with(['flash' => [
            'type' => 'success',
            'message' => __("Halaman berhasil diperbarui")
        ]]);
    }


    public function destroy(Request $request, $id){
        $page = Page::findOrFail($id);
        $page->delete();
        Cache::forget('pagesGlobal');
        return back()->with(['flash' => [
            'type' => 'success',
            'message' => __("Halaman berhasil dihapus")
        ]]);
    }

}
