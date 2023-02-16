<?php

namespace Database\Seeders;

use App\Models\Course;
use App\Models\Enrollment;
use App\Models\OrderHistory;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class EnrollmentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $totaLCourse = Course::count();

        $users = User::all();

        foreach ($users as $user) {
           if($user->role == 'admin') continue;

            $randomCourse = rand(1, $totaLCourse);
            $perusershoudhave = rand(1, 10);

            for ($i = 0; $i <= $perusershoudhave; $i++) {
                $checkEnrollment = $user->enrolledCourses()->where('course_id', $randomCourse)->first();
                if ($checkEnrollment) {
                    continue;
                }
                $course = Course::find($randomCourse);
                if($course->user_id == $user->id) continue;

                OrderHistory::create([
                    'user_id' => $user->id,
                    'course_id' => $course->id,
                    'seller_id' => $course->user_id,
                    'payment_details' => null,
                    'price' => $course->price ,
                    'tax' => $course->price == 0 ? 0 : 8000,
                    'status' => 'success',
                ]);

                Enrollment::create([
                    'user_id' => $user->id,
                    'course_id' => $course->id,
                    'progress' => rand(0, 100),
                    'is_completed' => rand(0, 1),
                ]);
            }
        }
    }
}
