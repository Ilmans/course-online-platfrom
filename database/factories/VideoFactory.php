<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Video>
 */
class VideoFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition()
    {
        return [
           
            'title' => $this->faker->name,
            'slug' => $this->faker->slug,
            'title' => $this->faker->title,
            'description' => $this->faker->text,
            // video url from youtube
            'url' => 'http://course-online.lar/videos/test.mp4',
            'section' => $this->faker->word,
            'order_num' => $this->faker->randomNumber(),
            'duration' => $this->faker->randomNumber(),
            'is_preview' => $this->faker->boolean,
        ];
    }
}
