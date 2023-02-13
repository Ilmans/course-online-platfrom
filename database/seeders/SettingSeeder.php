<?php

namespace Database\Seeders;

use App\Models\Setting;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class SettingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $settings = [
            [
                'key' => 'site_name',
                'value' => 'MP Course',
                'type' => 'string',
                'group' => 'general',
            ],
            [
                'key' => 'site_logo',
                'value' => 'MC.png',
                'type' => 'string',
                'group' => 'general',
            ],
            [
                'key' => 'site_favicon',
                'value' => 'favicon.png',
                'type' => 'string',
                'group' => 'general',
            ],
            [
                'key' => 'site_description',
                'value' => 'MP Course adalah platform pembelajaran online yang menyediakan berbagai macam kursus dan mengijinkan pengguna untuk membuat kursus sendiri.',
                'type' => 'string',
                'group' => 'general',
            ],
            [
                'key' => 'site_email',
                'value' => 'admin@m-pedia.co.id',
                'type' => 'string',
                'group' => 'contact',
            ],
            [
                'key' => 'site_phone',
                'value' => '6282298859671',
                'type' => 'string',
                'group' => 'contact',
            ],
            [
                'key' => 'site_address',
                'value' => 'Jl. Raya Karehkel No. 1, Kec. Leuwiliang, Kabupaten Bogor, Jawa Barat 16640',
                'type' => 'string',
                'group' => 'contact',
            ],
            [
                'key' => 'facebook',
                'value' => 'https://www.facebook.com/m.pedia.co.id',
                'type' => 'string',
                'group' => 'social',
            ],
            [
                'key' => 'twitter',
                'value' => 'https://twitter.com/m_pedia',
                'type' => 'string',
                'group' => 'social',
            
            ],
            [
                'key' => 'instagram',
                'value' => 'https://www.instagram.com/m.pedia.co.id',
                'type' => 'string',
                'group' => 'social',
            ],
            [
                'key' => 'linkedin',
                'value' => 'https://www.linkedin.com/company/m-pedia',
                'type' => 'string',
                'group' => 'social',
            ],
           
          
               
           
        ];

        Setting::insert($settings);
    }
}
