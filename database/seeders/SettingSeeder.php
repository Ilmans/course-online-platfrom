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
            [
                'key' => 'fee_checkout',
                'value' => 8000,
                'type' => 'integer',
                'group' => 'transactions'
            ],
            [
                'key' => 'fee_withdraw',
                'value' => 10000,
                'type' => 'integer',
                'group' => 'transactions'
            ],
            // midtrans key and setting
            [
                'key' => 'midtrans_server_key',
                'value' => 'SB-Mid-server-0ZQ2Z2Q2Z2Q2Z2Q2Z2Q2Z2Q2',
                'type' => 'string',
                'group' => 'midtrans',
            ],
            [
                'key' => 'midtrans_client_key',
                'value' => 'SB-Mid-client-0ZQ2Z2Q2Z2Q2Z2Q2Z2Q2Z2Q2',
                'type' => 'string',
                'group' => 'midtrans',
            ],
            [
                'key' => 'midtrans_is_production',
                'value' => false,
                'type' => 'boolean',
                'group' => 'midtrans',
            ],
            // amazon s3
            [
                'key' => 'aws_access_key_id',
                'value' => 'AKIAIOSFODNN7EXAMPLE',
                'type' => 'string',
                'group' => 'aws',
            ],
            [
                'key' => 'aws_secret_access_key',
                'value' => 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY',
                'type' => 'string',
                'group' => 'aws',

            ],
                [
                    'key' => 'aws_default_region',
                    'value' => 'us-east-1',
                    'type' => 'string',
                    'group' => 'aws',
                ],
                [
                    'key' => 'aws_bucket',
                    'value' => 'mp-course',
                    'type' => 'string',
                    'group' => 'aws',
                ],
                [
                    'key' => 'aws_url',
                    'value' => 'https://mp-course.s3.amazonaws.com/',
                    'type' => 'string',
                    'group' => 'aws',
                ],
                //  email smtp
                [
                    'key' => 'mail_driver',
                    'value' => 'smtp',
                    'type' => 'string',
                    'group' => 'smpt',
                ],
                [
                    'key' => 'mail_host',
                    'value' => 'smtp.mailtrap.io',
                    'type' => 'string',
                    'group' => 'smpt',
                ],
                [
                    'key' => 'mail_port',
                    'value' => 2525,
                    'type' => 'integer',
                    'group' => 'smpt',
                ],
                [
                    'key' => 'mail_username',
                    'value' => 'null',
                    'type' => 'string',
                    'group' => 'smpt',
                ],
                [
                    'key' => 'mail_password',
                    'value' => 'null',
                    'type' => 'string',
                    'group' => 'smpt',
                ],
                [
                    'key' => 'mail_encryption',
                    'value' => 'null',
                    'type' => 'string',
                    'group' => 'smpt',
                ],
               
                // google socialite
                [
                    'key' => 'google_client_id',
                    'value' => 'null',
                    'type' => 'string',
                    'group' => 'google',

                ],[
                    'key' => 'google_client_secret',
                    'value' => 'null',
                    'type' => 'string',
                    'group' => 'google',
                ],
                [
                    'key' => 'google_redirect',
                    'value' => 'http://localhost:8000/login/google/callback',
                    'type' => 'string',
                    'group' => 'google',
                ],
  // smtp
                
               
                

           
          
               
           
        ];

        Setting::insert($settings);
    }
}
