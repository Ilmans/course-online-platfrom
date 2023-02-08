<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
            $parent = [
                [
                    'name' => 'UI/UX Design',
                    'slug' => 'ui-ux-design',
                    'parent_id' => null
                ],
            
                [
                    'name' => 'Web Development',
                    'slug' => 'web-development',
                    'parent_id' => null
                ],
                [
                    'name' => 'Mobile Development',
                    'slug' => 'mobile-development',
                    'parent_id' => null
                ],
           
                [
                    'name' => 'Digital Marketing',
                    'slug' => 'digital-marketing',
                    'parent_id' => null
                ],
                [
                    'name' => 'IT & Software',
                    'slug' => 'it-software',
                    'parent_id' => null
                ]
            ];

            Category::insert($parent);
            $child = [
                
                [
                    'name' => 'Java',
                    'parent_id' => '2'
                ],
                [
                    'name' => 'Html & CSS',
                    'parent_id' => '2'
                ],
                [
                    'name' => 'PHP',
                    'parent_id' => '2'
                
                ],
                [
                    'name' => 'Laravel',
                    'parent_id' => '2'

                ],
                [
                    'name' => 'Python',
                    'parent_id' => '2'
                ],
                [
                    'name' => 'JavaScript',
                    'parent_id' => '2'
                ],
                [
                    'name' => 'React Js',
                    'parent_id' => '2'
                ],
                [
                    'name' => 'Figma',
                    'parent_id' => '1'
                ],
                [
                    'name' => 'Adobe XD',
                    'parent_id' => '1'
                ],
                [
                    'name' => 'Adobe Photoshop',
                    'parent_id' => '1'
                ],
              // make array who relasi to mobile development, digital marketing, it & software
              [
                'name' => 'Android',
                'parent_id' => '3'
              ],

              [
                'name' => 'IOS',
                'parent_id' => '3'
              ],

              [
                'name' => 'SEO',
                'parent_id' => '4'
              ],

              [
                'name' => 'Google Ads',
                'parent_id' => '4'
              ],

              [
                'name' => 'Facebook Ads',
                'parent_id' => '4'
              ],

              [
                'name' => 'Microsoft Office',
                'parent_id' => '5'
              ],

              [
                'name' => 'Microsoft Excel',
                'parent_id' => '5'
              ],

              [
                'name' => 'Microsoft Word',
                'parent_id' => '5'
              ],

              [
                'name' => 'Microsoft Powerpoint',
                'parent_id' => '5'
              ]
            
                
            ];

           Category::insert($child);
    }
}
