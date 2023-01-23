<?php

namespace App\Providers;

use App\Services\AuthService;
use App\Services\Impl\AuthServiceImpl;
use Illuminate\Contracts\Support\DeferrableProvider;
use Illuminate\Support\ServiceProvider;

class UserServiceProvider extends ServiceProvider implements DeferrableProvider
{
    /**
     * Register services.
     *
     * @return void
     */

     public array $singletons = [
        AuthService::class => AuthServiceImpl::class,
    ];
    public function provides()
    {
        return [AuthService::class];
    }
    public function register()
    {
        $this->app->bind(AuthService::class, AuthServiceImpl::class);
       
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
