<!doctype html>
<html>
<head>
<meta charset="UTF-8">
<title>Certification</title>
<meta http-equiv="X-UA-Compatible" content="IE=edge" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<link href="{{asset('css/certificate.css')}}" rel="stylesheet" type="text/css">
</head>
    
<body>
<div class="cert-container">
  <div class="border-gray">
    <div class="border-red">
      <div class="content">
          <img id="mt-logo" src="{{asset("images/logo/MC2.png")}}" alt="Logo Goes Here" />
          <div id="mt-stamp">

            <img id="" src="{{$user->sign}}" alt="Certified Stamp" />
            <p>{{$course->instructor->name}}</p>
            <p>Mentor</p>
          </div>
         
          
              <ul class="credentials">
                <li>
                    <p id="cert-id">Certificate Id: <span>{#####}</span></p>
                </li>
                <li>
                    <p id="lms-id">Learning Management System Id: <span>######</span></p>
                </li>
              </ul>
          
            <div class="copytext-container">
                <div class="congrats-copytext">
                    <h1>Certificate of Completion</h1><br>
                    <h2>Congratulations <span>to</span><span> {{$user->name}}</span></h2><br>
                 
                </div>
                
                <div class="course-copytext">
                    <h1><span>{{$course->name}}</span></h1><br>
                    <h2>Course Completed on: <span>{{$enrollment->updated_at}}</span></h2><br>
                 
                    
                </div>
                <div class="address-copytext">
                    <address>MP Course <br> Indonesia <br> Bogor, Jawa Barat 16640</address>
                    <a href="#" id="mt-site"><em>www.course-online.lar</em></a>
                </div>
            </div>
      </div>
    </div>
  </div>
</div>
    
</body>
</html>
