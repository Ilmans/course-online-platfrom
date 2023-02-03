<?php 

namespace App\Http\Requests;
class CourseValidationRules {

  public static function rules () : array
  {
     return [
            'name' => 'required|string|max:70|min:15',
            'about' => 'nullable|sometimes|string|min:50|max:500',
            'details' => 'nullable|sometimes|string|min:200|max:10000',
            'language' => 'nullable|string',
            'level' => 'nullable|string',
            'category' => 'nullable|integer',
            'subcategories' => 'nullable|array',
            'requirements' => 'nullable|array',
            'requirements.*' => 'nullable|string|min:10|max:100',
            'will_learn' => 'nullable|array',
            'will_learn.*' => 'nullable|string|min:10|max:100',
            'thumbnail' => 'nullable|sometimes|image|mimes:jpeg,png,jpg|max:10000',
            'price' => 'nullable|numeric',
            'discount' => 'nullable|numeric',
            'discount_end' => 'required_with:discount|nullable|date',
        ];
  }
}

?>