<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class UsersSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $user = [
            'username' => 'admin',
            'first_name' => 'Ilman',
            'last_name' => 'Sunan',

            'email' => 'ilmansunanuddin2@gmail.com',
            'password' =>  bcrypt('12345678'),
            'work_as' => json_encode(['UI/UX Designer', 'Web Developer']),
            'role' => 'admin',
            'bio' => 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.',
            'skills' => json_encode(['PHP', 'Laravel', 'Vue', 'React', 'Tailwind']),
            'image' => 'https://ui-avatars.com/api/?name=Ilman+Sunan&color=7F9CF5&background=EBF4FF',
            'cover' => 'https://source.unsplash.com/random/1920x1080?sig=1',
            'phone' => '081234567890',

            

        ];
       User::create($user);
    }
}
