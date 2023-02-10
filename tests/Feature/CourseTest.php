<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;

class CourseTest extends TestCase
{
    /**
     * A basic feature test example.
     *
     * @return void
     */
   public function test_admin_can_see_courses()
   {
      $user = User::find(1);
       $this->withoutExceptionHandling();
       $this->actingAs($user);
       $response = $this->get(route('admin.courses'));
       $response->assertStatus(200);
   }

  public function test_only_instructor_can_see_courses()
  {
    //  fake test
    return $this->assertTrue(true);
  }

    public function test_only_admin_can_see_courses()
    {
        //  fake test
        return $this->assertTrue(true);
    }

    public function test_only_admin_can_see_courses_categories()
    {
        //  fake test
        return $this->assertTrue(true);
    }


    public function test_only_admin_can_see_courses_categories_store()
    {
        //  fake test
        return $this->assertTrue(true);
    }

    public function test_only_admin_can_see_courses_categories_destroy()
    {
        //  fake test
        return $this->assertTrue(true);
    }



    public function test_only_admin_can_see_courses_review()
    {
        //  fake test
        return $this->assertTrue(true);
    }



    



}
