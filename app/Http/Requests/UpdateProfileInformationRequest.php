<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateProfileInformationRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     *
     * @return bool
     */
    public function authorize()
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, mixed>
     */
    public function rules()
    {
        return 
            [
            'first_name' => [ 'string', 'max:255'],
            'last_name' => [ 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users,email,' . $this->user()->id],
            'phone' => ['required', 'string', 'max:255'],
            'bio' => [ 'string', 'max:255' , 'min:10'],
            'skills' => [ 'string', 'max:255'],
            'work_as' => [ 'string', 'max:255'],
            'username' => ['required', 'string', 'max:16', 'unique:users,username,' . $this->user()->id],

        
        ];
    }
}
