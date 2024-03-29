<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\CourseCategorie;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;
class CoursesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $courses = array(
  "Web Development" => array(
    "Laravel Pemula sampai Mahir",
    "VueJS: Membangun Aplikasi Web Front-End",
    "ReactJS: Membuat Aplikasi Web Interaktif",
    "AngularJS: Membuat Aplikasi Web Dinamis",
    "NodeJS: Membuat Aplikasi Web Server-Side",
    "PHP untuk Pemula: Membuat Aplikasi Web Dinamis",
    "Bootstrap 4: Membuat Aplikasi Web Responsive",
    "HTML5 dan CSS3: Membuat Desain Web Modern",
    "CodeIgniter: Membuat Aplikasi Web Dinamis dengan PHP",
    "Django: Membuat Aplikasi Web dengan Python",
    "Flask: Membuat Aplikasi Web dengan Python",
    "Express.js: Membuat Aplikasi Web Server-Side dengan NodeJS",
    "Ruby on Rails: Membuat Aplikasi Web dengan Ruby",
    "ASP.NET: Membuat Aplikasi Web dengan C#",
    "ASP.NET Core: Membuat Aplikasi Web dengan .NET Core",
    "Drupal 8: Membuat Situs Web dengan Drupal",
    "Magento: Membuat Toko Online dengan Magento",
  ),
  "UI/UX Design" => array(
    "Belajar Desain Grafis untuk Pemula",
    "Belajar Adobe Photoshop",
    "Belajar Adobe Illustrator",
    "Belajar Adobe XD",
    "Belajar Sketch",
    "Belajar Figma",
    "Belajar InVision",
    "Belajar Desain UI/UX",
    "Belajar Desain Responsif",
    "Belajar Desain Produk Digital",
  ),
  "Mobile Development" => array(
    "Belajar Android Development",
    "Belajar iOS Development",
    "Belajar Flutter: Membuat Aplikasi Mobile dengan Google Flutter",
    "Belajar React Native: Membuat Aplikasi Mobile dengan React Native",
    "Belajar Swift: Membuat Aplikasi Mobile dengan Swift",
    "Belajar Kotlin: Membuat Aplikasi Android dengan Kotlin",
  ),
  "Digital Marketing" => array(
    "SEO: Meningkatkan Peringkat di Mesin Pencari",
    "Google Ads: Meningkatkan Lalu Lintas ke Situs Web",
    "Social Media Marketing: Meningkatkan Jangkauan dan Keterlibatan",
    "Email Marketing: Meningkatkan Kepuasan Pelanggan",
    "Content Marketing: Meningkatkan Kesadaran Merek",
    "Affiliate Marketing: Meningkatkan Penjualan",
    "Analytics: Membuat Keputusan yang Lebih Baik",
    "E-commerce: Membuat Toko Online yang Sukses",
  ),
  "IT & Software" => array(
    "Learning: Membuat Aplikasi Web dengan Ruby on Rails",
    "Pengantar ke Data Mining: Menemukan Pola dalam Data",
    "Neural Networks: Membuat Aplikasi Machine Learning",
    "Machine Learning: Membuat Aplikasi Machine Learning",
    "Data Science: Membuat Aplikasi Data Science",
    "Data Visualization: Membuat Visualisasi Data",
    "Data Analysis: Membuat Analisis Data",
    "Data Mining: Membuat Aplikasi Data Mining",
    "Data Warehouse: Membuat Aplikasi Data Warehouse",
    "Data Engineering: Membuat Aplikasi Data Engineering",
    "Data Analytics: Membuat Aplikasi Data Analytics",
    "Data Science: Membuat Aplikasi Data Science",
  )
);

$requirements = array( 'requirement 1' , 'requirements 2' , 'requirements 3' , 'requirements 4' ,' requirements 5');
$will_learn = array( 'will learn 1' , 'will learn 2' , 'will learn 3' , 'will learn 4' ,' will learn 5');
$level = ['beginner', 'intermediate', 'expert'];

$colors = array(
    'FF5733',
    'FFC300',
    'DAF7A6',
    'FFC2D2',
    'C70039',
    '900C3F',
    '581845',
    '900D0D',
    'FF7F50',
    '4CAF50'
);
            foreach ($courses as $category => $course) {
                $idCategory = Category::where('name', $category)->first()->id;
                $subcategories = Category::where('parent_id', $idCategory)->get()->toArray();
             
                foreach ($course as $key => $value) {
                   $courseCategory = [$idCategory];
                   $subcategorieslength = count($subcategories);
                   $randomSub = rand(0, $subcategorieslength - 1);
                   $idsub = $subcategories[$randomSub]['id'];
                    
                   
                    $course = new \App\Models\Course();
                    $course->user_id = rand(1, 2);
                    $course->slug = Str::slug($value);
                    //  image with text and background color
                    $course->thumbnail = 'https://via.placeholder.com/500x300/' . $colors[rand(0, 9)] . '/FFFFFF?text=' . $value;
                    $course->status = 'published';
                    $course->name = $value;
                    $course->price = rand(0, 789999);
                    $course->language = 'Indonesia';
                    $course->requirements = json_encode($requirements);
                    $course->will_learn = json_encode($will_learn);
                    $course->level = $level[rand(0, 2)];
                    $course->about = 'Lorem ipsum dolor s sit amet, consectetur adipiscing elit. Nullam auctor, nisl a ultricies tincidunt, nisl nisl aliquam nisl, eu aliquam nisl nisl eu nisl. Nullam auctor, nisl a ultricies tincidunt, nisl nisl aliquam nisl, eu aliquam nisl nisl eu nisl.';
                    $course->details = '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam auctor, nisl a ultricies tincidunt, nisl nisl aliquam nisl, eu aliquam nisl nisl eu nisl. Nullam auctor, nisl a ultricies tincidunt, nisl nisl aliquam nisl, eu aliquam nisl nisl eu nisl.
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam auctor, nisl a ultricies tincidunt, nisl nisl aliquam nisl, eu aliquam nisl nisl eu nisl. Nullam auctor, nisl a ultricies tincidunt, nisl nisl aliquam nisl, eu aliquam nisl nisl eu nisl.
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam auctor, nisl a ultricies tincidunt, nisl nisl aliquam nisl, eu aliquam nisl nisl eu nisl. Nullam auctor, nisl a ultricies tincidunt, nisl nisl aliquam nisl, eu aliquam nisl nisl eu nisl.
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam auctor, nisl a ultricies tincidunt, nisl nisl aliquam nisl, eu aliquam nisl nisl eu nisl. Nullam auctor, nisl a ultricies tincidunt, nisl nisl aliquam nisl, eu aliquam nisl nisl eu nisl.
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam auctor, nisl a ultricies tincidunt, nisl nisl aliquam nisl, eu aliquam nisl nisl eu nisl. Nullam auctor, nisl a ultricies tincidunt, nisl nisl aliquam nisl, eu aliquam nisl nisl eu nisl.
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam auctor, nisl a ultricies tincidunt, nisl nisl aliquam nisl, eu aliquam nisl nisl eu nisl. Nullam auctor, nisl a ultricies tincidunt, nisl nisl aliquam nisl, eu aliquam nisl nisl eu nisl.</p>';
                    $course->save();
                    


                   
                    CourseCategorie::insert([
                        'course_id' => $course->id,
                        'category_id' => $idCategory
                    ]);
                    CourseCategorie::insert([
                        'course_id' => $course->id,
                        'category_id' => $idsub
                    ]);
                }
            }
}
}
