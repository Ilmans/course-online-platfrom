<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Repositories\CourseCategoryRepository;
use App\Models\Category;
use App\Models\Course;
use App\Models\CourseCategorie;
use Illuminate\Http\Request;

class AdminCategoryController extends Controller
{
    
    private $categoryRepository;
    public function __construct(CourseCategoryRepository $categoryRepository)
    {
        $this->categoryRepository = $categoryRepository;
    }

    public function index ( Request $request )
    {
        $categories = Category::with(['parent','children'])->latest()->paginate(10);
        $parents = Category::whereNull('parent_id')->get();
       
        return inertia('Admin/Categories', compact('categories','parents'));
    }

    public function store ( Request $request )
    {
       
        
        $request->validate(['name' => 'required|unique:categories,name']);
        Category::create([
            'name' => $request->name,
            'parent_id' => $request->parent_id == 0 ? null : $request->parent_id
        
        ]);
        return redirect()->route('admin.courses.categories')->with(['flash' => ['type' => 'success','message' => __("Kategori berhasil ditambahkan") ]]);
    }

    public function destroy ( Request $request, $id )
    {

        $check = CourseCategorie::where('category_id',$id)->count();
        if($check > 0){
            return redirect()->route('admin.courses.categories')->with(['flash' => ['type' => 'error','message' => __("Kategori tidak bisa dihapus karena masih digunakan") ]]);
        }
        $category = Category::findOrFail($id);
        $category->delete();
        return redirect()->route('admin.courses.categories')->with(['flash' => ['type' => 'success','message' => __("Kategori berhasil dihapus") ]]);
    }
    
}
