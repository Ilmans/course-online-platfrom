<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
           <meta http-equiv="x-ua-compatible" content="ie=edge">
        <meta name="robots" content="noindex, follow" />
    <meta name="description" content="">
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">
        <title inertia>Mp Course</title>
          <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500&display=swap" rel="stylesheet">
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.9.1/font/bootstrap-icons.css">
        <link rel="stylesheet" href="{{asset('assets/css/plugins/feather.css')}}">
        <link rel="stylesheet" href="{{asset('assets/css/plugins/fontawesome.min.css')}}">
        <link rel="stylesheet" href="{{asset('assets/css/vendor/slick.css')}}">
        <link rel="stylesheet" href="{{asset('assets/css/vendor/slick-theme.css')}}"> <link rel="stylesheet" href="{{asset('assets/css/plugins/euclid-circulara.css')}}">
        <link rel="stylesheet" href="{{asset('assets/css/plugins/swiper.css')}}">
        <link rel="stylesheet" href="{{asset('assets/css/plugins/sal.css')}}">
        <link rel="stylesheet" href="{{asset('assets/css/plugins/magnify.css')}}">
        <link rel="stylesheet" href="{{asset('assets/css/plugins/odometer.css')}}">
        <link rel="stylesheet" href="{{asset('assets/css/plugins/animation.css')}}"><link rel="stylesheet" href="{{asset('assets/css/plugins/jquery-ui.css')}}">
        <link rel="stylesheet" href="{{asset('assets/css/plugins/magnigy-popup.min.css')}}"> @routes
        @viteReactRefresh
        @vite('resources/js/app.jsx')
        @inertiaHead
        </head>
        <body class="" data-topbar="dark">
        @inertia
        <script>const global = globalThis;
       
        </script>
        </body>
</html>

 