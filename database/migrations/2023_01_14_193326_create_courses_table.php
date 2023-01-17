<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('courses', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->references('id')->on('users')->onDelete('cascade');
          
            $table->string('name');
            $table->string('slug');
            $table->string('thumbnail');
            $table->string('about');
            $table->text('details');
            $table->json('will_learn');
            $table->text('requirements');
            $table->enum('level',['beginner','intermediate','expert']);
            $table->string('language');
            $table->boolean('certificate');
            $table->boolean('is_published');
            $table->integer('price');
            $table->integer('duration');
            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('courses');
    }
};
