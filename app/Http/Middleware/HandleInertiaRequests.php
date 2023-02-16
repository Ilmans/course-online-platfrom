<?php

namespace App\Http\Middleware;

use App\Http\Repositories\CourseRepository;
use App\Models\Category;
use App\Models\Page;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Inertia\Middleware;
use Tightenco\Ziggy\Ziggy;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     * @param  \Illuminate\Http\Request  $request
     * @return string|null
     */

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Defines the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     * @param  \Illuminate\Http\Request  $request
     * @return array
     */
    public function share(Request $request): array
    {
       // dd(app()->getLocale());

        $popularCourses = fn () => Cache::rememberForever('popularCoursesGlobal',fn () => app(CourseRepository::class)->popularCourses(4));
        $config = fn () => Cache::rememberForever('config', function () {
           return Setting::whereIn('group',['contact','general','social','midtrans'])->get()->mapWithKeys(fn ($item) => [$item->key => $item->value])->toArray();
            
        });
        
        try {
            $flash = $request->session()->get('flash');
        } catch (\Throwable $th) {
            $flash = null;
        }

        return array_merge(parent::share($request), [
             'ziggy' => function () use ($request) {
                return array_merge((new Ziggy())->toArray(), [
                    'location' => $request->url(),
                ]);
            },
           
            'config' => $config,
            'pages' => fn () => Cache::rememberForever('pagesGlobal', fn () => Page::whereStatus('published')->get()),
            'flash' => fn () => $flash,
            'user' => fn () => $request->user() ? Cache::rememberForever('user'.$request->user()->id, fn () => $request->user()->only('id', 'name','username', 'email', 'image', 'role','cover','first_name','last_name','sign')) : null,
            'categoriesHeader' => Cache::rememberForever('categories', fn () => Category::category()->with(['children'])->get()),
            // 'subcategoriesHeader' => Cache::rememberForever('subcategories', fn () => Category::subCategory()->get()),
            'language' => fn () => translations(base_path('lang/' . app()->getLocale() . '.json')),
            'locale' => fn () => app()->getLocale(),
            'popularCoursesGlobal' => $popularCourses,
        ]);
    }
}
