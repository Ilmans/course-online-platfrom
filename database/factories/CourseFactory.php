<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Course>
 */
class CourseFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition()
    {
        return [
             'name' => $this->faker->sentence(3),
             'slug' => $this->faker->slug(3),
            'thumbnail' => 'https://picsum.photos/seed/' . $this->faker->word() . '/640/480',
            'details' => $this->faker->paragraph(10),
            'will_learn' => json_encode([$this->faker->sentence(3), $this->faker->sentence(3), $this->faker->sentence(3), $this->faker->sentence(3)]),
            'about' => $this->faker->sentence(3),
            'requirements' => json_encode(['requirement 1', 'requirement 2', 'requirement 3']),
            'language' => $this->faker->randomElement(['English', 'Arabic', 'Indonesia']),
            'certificate' => $this->faker->boolean(),
            'level' => $this->faker->randomElement(['beginner', 'intermediate', 'expert']),
            'is_published' => $this->faker->boolean(),
            'price' => $this->faker->numberBetween(100000, 1000000),
            'user_id' => 1,
            'duration' => $this->faker->randomNumber(),
           
        ];
    }
}
