<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
           <meta http-equiv="x-ua-compatible" content="ie=edge">
        <meta name="robots" content="noindex, follow" />
    <meta name="description" content="">
    <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">
        <title inertia>Mp Course</title>
   
          <link rel="stylesheet" href="{{asset('assets/css/plugins/feather.css')}}">
          {{-- change all to dinamic  --}}
        <link rel="stylesheet" href="{{asset('assets/css/plugins/fontawesome.min.css')}}">
          
    <link rel="stylesheet" href="{{asset('assets/css/vendor/slick.css')}}">
    <link rel="stylesheet" href="{{asset('assets/css/vendor/slick-theme.css')}}">


    <link rel="stylesheet" href="{{asset('assets/css/plugins/euclid-circulara.css')}}">
    <link rel="stylesheet" href="{{asset('assets/css/plugins/swiper.css')}}">
    <link rel="stylesheet" href="{{asset('assets/css/plugins/sal.css')}}">
    <link rel="stylesheet" href="{{asset('assets/css/plugins/magnify.css')}}">
    <link rel="stylesheet" href="{{asset('assets/css/plugins/odometer.css')}}">
    <link rel="stylesheet" href="{{asset('assets/css/plugins/animation.css')}}">

    <link rel="stylesheet" href="{{asset('assets/css/plugins/jquery-ui.css')}}">
    <link rel="stylesheet" href="{{asset('assets/css/plugins/magnigy-popup.min.css')}}">

        @routes
        @viteReactRefresh
        @vite('resources/js/app.jsx')
        @inertiaHead
    </head>
    <body class="">
        @inertia
     {{-- <script src="assets/js/vendor/jquery.js"></script>
    <script src="assets/js/vendor/bootstrap.min.js"></script>
    <script src="assets/js/vendor/sal.js"></script>
    <script src="assets/js/vendor/swiper.js"></script>
    <script src="assets/js/vendor/magnify.min.js"></script>
    <script src="assets/js/vendor/jquery-appear.js"></script>
    <script src="assets/js/vendor/odometer.js"></script>
    <script src="assets/js/vendor/backtotop.js"></script>
    <script src="assets/js/vendor/isotop.js"></script>
    <script src="assets/js/vendor/imageloaded.js"></script>

    <script src="assets/js/vendor/wow.js"></script>
    <script src="assets/js/vendor/waypoint.min.js"></script>
    <script src="assets/js/vendor/easypie.js"></script>
    <script src="assets/js/vendor/text-type.js"></script>
    <script src="assets/js/vendor/jquery-one-page-nav.js"></script>
    <script src="assets/js/vendor/bootstrap-select.min.js"></script>
    <script src="assets/js/vendor/jquery-ui.js"></script>
    <script src="assets/js/vendor/magnify-popup.min.js"></script>
    <script src="assets/js/vendor/paralax-scroll.js"></script>
    <script src="assets/js/vendor/paralax.min.js"></script>
    <script src="assets/js/vendor/countdown.js"></script>
        
      <script src="assets/js/vendor/sal.js"></script> --}}
    
    </body>
</html>

 