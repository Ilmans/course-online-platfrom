<!doctype html>
<html>
<head>
<meta charset="UTF-8">
<title>Certification</title>
<meta http-equiv="X-UA-Compatible" content="IE=edge" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<link href="{{asset('css/certificatee.css')}}" rel="stylesheet" type="text/css">
</head>

<style>
  @page {
    margin: 0;
    
  }
</style>
    
<body>

  <?php 
    $logo = $config['site_logo'];
    ?>
<div class="certificate-container">
    <div class="certificate">
        <div class="water-mark-overlay"></div>
        <div class="certificate-header">
            <img src="{{asset("images/logo/$logo")}}"
             alt="logo" class="logo">
        </div>
        <div class="certificate-body">
           
          <h1>Certificate of Completion</h1>
          <p class="certificate-title"><strong>This certificate proudly presented to</strong></p>
            <p class="student-name">{{$user->first_name}} {{$user->last_name}}</p>
            <div class="certificate-content">
                <div class="about-certificate">
                    <p>
                  FOR SUCCESSFULLY COMPLETING ALL CONTENS ON ONLINE COURSE
                </p>
                </div>
                <p class="topic-title">
                    <strong>" {{$course->name}} "</strong>
                </p>
                <div class="text-center">
                    <p class="topic-description text-muted">
                      This certificate is has verified by {{$config['site_name']}} that the above named student has successfully completed the course.
                       
                       </p>
                </div>
            </div>
            <div class="certificate-footer text-muted">
                <div class="row">
                    <div class="ttd">
                            <img class="sign" src="{{$course->user->sign}}" alt="a">
                        <p class="separator"> ______________________</p>
                    </div>
                 
                      
                            <div class="col-md-6">
                                <p>
                                   {{$course->user->first_name}} {{$course->user->last_name}}
                                </br>
                                    <small>Course Instructor</small>
                                  
                                </p>
                          
                            
                      
                    </div>
                </div>


            </div>
            
        </div>
        <div class="mt-4 info-web">
            <p>{{$config['site_name']}}</p>
           
          <p>{{$config['site_address']}}</p>
        </div>
    </div>
</div>
    
</body>
</html>
