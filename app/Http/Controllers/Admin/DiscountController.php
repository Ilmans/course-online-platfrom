<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Discount;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class DiscountController extends Controller
{
    public function index(Request $request){
        $discounts = Discount::with(['course']);
        $discounts->when($request->course_id, function($query) use ($request){
            return $query->where('course_id',$request->course_id);
        });
        $discounts = $discounts->latest()->paginate(10)->withQueryString();
        return inertia('Admin/Discounts/Index',compact('discounts'));
    }


    public function store(Request $request){
        $request->validate([
            'course_id' => 'required|exists:courses,id',
            'percentage' => 'required|numeric|min:1|max:100',
            'discount_end' => 'required|date|after:today',
        ]);

        $check = Discount::where('course_id',$request->course_id)->first();
        if($check){
           // return validation error
            throw ValidationException::withMessages([
                'course_id' => __("Diskon sudah ada untuk kursus ini")
            ]);
        }

        Discount::create($request->all());
        return redirect()->back()->with(['flash' => [
            'type' => 'success',
            'message' => __("Diskon berhasil ditambahkan")
        ]]);
    }


    public function destroy(Discount $discount,Request $request){
        $discount->delete();
         return redirect()->back()->with(['flash' => [
            'type' => 'success',
            'message' => __("Diskon berhasil dihapus")
        ]]);

    }
}
