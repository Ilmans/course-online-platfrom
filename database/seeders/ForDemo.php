<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ForDemo extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $this->call([
            UsersSeeder::class,
        ]);

        $user = new \App\Models\User();
        $user->factory()->count(100)->create();
        $this->call([
            SettingSeeder::class,
            CategorySeeder::class,
            CoursesSeeder::class,
            VideoSeeder::class,
            EnrollmentSeeder::class,
            ReviewSeeder::class,
        ]);
    }
}
