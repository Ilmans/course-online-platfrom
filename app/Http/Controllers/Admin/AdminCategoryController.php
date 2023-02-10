<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Repositories\CourseCategoryRepository;
use App\Models\Category;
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
        $categories = Category::with(['parent','children'])->paginate(10);
        return inertia('Admin/Categories', compact('categories'));
    }

    public function store ( Request $request )
    {
       
        $request->validate(['name' => 'required|unique:categories,name',
        'parent_id' => 'nullable|exists:categories,id']);
        Category::create($request->all());
        return redirect()->route('admin.courses.categories')->with(['flash' => ['type' => 'success','message' => __("Kategori berhasil ditambahkan") ]]);
    }

    public function destroy ( Request $request, $id )
    {
        $category = Category::findOrFail($id);
        $category->delete();
        return redirect()->route('admin.courses.categories')->with(['flash' => ['type' => 'success','message' => __("Kategori berhasil dihapus") ]]);
    }
    
}
