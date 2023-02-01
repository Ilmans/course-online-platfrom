<?php

namespace Database\Seeders;

// use Illuminate\Database\Console\Seeds\WithoutModelEvents;

use App\Models\Category;
use App\Models\Course;
use App\Models\CourseCategorie;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     *
     * @return void
     */
    public function run()
    {
        // \App\Models\User::factory(10)->create();

        // \App\Models\User::factory()->create([
        //     'name' => 'Test User',
        //     'email' => 'test@example.com',
        // ]);
        $this->call(UsersSeeder::class);
        // run video factory inside course factory
      //  Course::factory(1000)->hasVideos(15)->create();
      

        $this->call(CategorySeeder::class);
        Course::all()->each(function ($course) {
            $rand = rand(1, 5);
            CourseCategorie::insert([
                'category_id' => $rand,
                'course_id' => $course->id
            ]);

           $subcategories = Category::where('parent_id', $rand)->get();
        
           // get only ID of subcategories and convert to array
              $subcategories = $subcategories->pluck('id')->toArray();
            for ($i = 1; $i < 2; $i++) {
                CourseCategorie::insert([
                    'category_id' => $subcategories[array_rand($subcategories)],
                    'course_id' => $course->id
                ]);
            }



        });

       

    }
}
