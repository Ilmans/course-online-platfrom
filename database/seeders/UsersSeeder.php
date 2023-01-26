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
            [
                'username' => 'admin',
                'first_name' => 'Ilman',
                'last_name' => 'Sunan',
              
                'email' => 'ilmansunanuddin2@gmail.com',
                //image inisial name
                'image' => 'https://ui-avatars.com/api/?name=Ilman+Sunan&background=0D8ABC&color=fff',
                'password' => bcrypt('12345678'),
            ],
            [
                'username' => 'ijmalramdan',
                'first_name' => 'Ijmal',
                'last_name' => 'Ramdan',
                'email' => 'ijmalramdan@gmail.com',
                'image' => 'https://ui-avatars.com/api/?name=Ijmal+Ramdan&background=0D8ABC&color=fff',
                'password' => bcrypt('12345678'),
            ]
        ];
       User::insert($user);
    }
}
