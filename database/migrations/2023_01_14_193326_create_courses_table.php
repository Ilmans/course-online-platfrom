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
            $table->string('thumbnail')->nullable();
            $table->string('about')->nullable();
            $table->text('details')->nullable();
            $table->json('will_learn')->nullable();
            $table->json('requirements')->nullable();
            $table->enum('level',['beginner','intermediate','expert']);
            $table->string('language')->nullable();
            $table->boolean('certificate')->default(false);
            $table->enum('status',['draft','published','unpublished','pending'])->default('draft');
            $table->integer('price')->default(0);
            $table->integer('duration')->default(0);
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
