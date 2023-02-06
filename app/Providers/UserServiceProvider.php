<?php

namespace App\Providers;

use App\Services\AuthService;
use App\Services\CheckoutService;
use App\Services\Impl\AuthServiceImpl;
use App\Services\Impl\CheckoutServiceImpl;
use App\Services\Impl\ManageCourseServiceImpl;
use App\Services\Impl\UserSettingServiceImpl;
use App\Services\ManageCourseService;
use App\Services\UserSettingService;
use Illuminate\Contracts\Support\DeferrableProvider;
use Illuminate\Support\ServiceProvider;

class UserServiceProvider extends ServiceProvider implements DeferrableProvider
{
    /**
     * Register services.
     *
     * @return void
     */

    //  public array $singletons = [
    //     AuthService::class => AuthServiceImpl::class
    // ];
    public function provides()
    {
        return [AuthService::class,
        UserSettingService::class,
        ManageCourseService::class,
        CheckoutService::class
    ];
    }
    public function register()
    {
       $this->app->bind(AuthService::class, AuthServiceImpl::class);
         $this->app->bind(UserSettingService::class, UserSettingServiceImpl::class);
         $this->app->bind(ManageCourseService::class, ManageCourseServiceImpl::class);
            $this->app->bind(CheckoutService::class, CheckoutServiceImpl::class);
       
    }

    /**
     * Bootstrap services.
     *
     * @return void
     */
    public function boot()
    {
        //
    }
}
