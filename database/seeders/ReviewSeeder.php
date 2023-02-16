<?php

namespace Database\Seeders;

use App\Models\Course;
use App\Models\Enrollment;
use App\Models\Review;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ReviewSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $allEnrollments = Enrollment::all();

        foreach ($allEnrollments as $enrollment) {
            $course = Course::find($enrollment->course_id);
            $instructor = User::find($course->user_id);
            $isHasReviewCourse = $course->reviews()->where('reviewable_id', $course->id)->where('reviewable_type', 'App\Models\Course')->where('user_id', $enrollment->user_id)->first();
            $isHasReviewInstructor = $course->reviews()->where('reviewable_id', $instructor->id)->where('reviewable_type', 'App\Models\User')->where('user_id', $enrollment->user_id)->first();

            if(!$isHasReviewCourse){
               Review::create([
                    'user_id' => $enrollment->user_id,
                    'reviewable_id' => $course->id,
                    'reviewable_type' => 'App\Models\Course',
                    'rating' => rand(1, 5),
                    'review' => 'Dummy review - otomatis by system'
                ]);
            }

            if(!$isHasReviewInstructor){
                Review::create([
                    'user_id' => $enrollment->user_id,
                    'reviewable_id' => $instructor->id,
                    'reviewable_type' => 'App\Models\User',
                    'rating' => rand(1, 5),
                    'review' => 'Dummy review - otomatis by system'
                ]);
            }
        }
            

    }
}
