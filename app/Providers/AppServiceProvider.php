<?php

namespace App\Providers;

use App\Models\Setting;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     *
     * @return void
     */
    public function register()
    {
        //
    }

    /**
     * Bootstrap any application services.
     *
     * @return void
     */
    public function boot()
    {
        $awsConfig = Cache::rememberForever('awskey',function(){
            return Setting::whereIn('group',[ 'aws','google','smpt'])->get()->mapWithKeys(fn($item) => [$item->key => $item->value])->toArray();
        });
        if($awsConfig['aws_access_key_id'] && $awsConfig['aws_secret_access_key'] && $awsConfig['aws_default_region'] && $awsConfig['aws_bucket']){
            config([
                'filesystems.disks.s3' => [
                    'driver' => 's3',
                    'key' => $awsConfig['aws_access_key_id'],
                    'secret' => $awsConfig['aws_secret_access_key'],
                    'region' => $awsConfig['aws_default_region'],
                    'bucket' => $awsConfig['aws_bucket'],
                    'url' => $awsConfig['aws_url'],
                ],
                // googel socialite
                'services.google' => [
                    'client_id' => $awsConfig['google_client_id'],
                    'client_secret' => $awsConfig['google_client_secret'],
                    'redirect' => $awsConfig['google_redirect'],
                    // devlopment
                    'redirect_uri' => $awsConfig['google_redirect'],
                ],

                // smtp 
                'mail.driver' => $awsConfig['mail_driver'],
                'mail.host' => $awsConfig['mail_host'],
                'mail.port' => $awsConfig['mail_port'],
                'mail.username' => $awsConfig['mail_username'],
                'mail.password' => $awsConfig['mail_password'],
                'mail.encryption' => $awsConfig['mail_encryption'],
                
            ]);
        }
      
        Model::preventLazyLoading(! app()->isProduction());
    }
}
