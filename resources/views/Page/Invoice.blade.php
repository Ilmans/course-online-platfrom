<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="ie=edge">
  <title>Document</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,300;0,400;0,500;0,600;0,700;1,100;1,600;1,700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="{{ asset('css/invoice.css') }}">
</head>
<body>
     <div class="invoice-wrapper">
        <div class="invoice-header">
          <div class="invoice-logo">
            <img src="{{ asset('images/logo/MC2.png') }}" alt="logo">
          </div>
          <div class="invoice-info">
            <h1>Invoice</h1>
            <p>Invoice #{{$orderHistory->order_reference}}</p>
            <p>Invoice Date: {{$orderHistory->created_at}}</p>
          </div>
        </div>

        <hr>

        <div class="invoice-body">
          <div class="invoice-body-header">
            <div class="invoice-body-header-left">
              <h3>Provided By</h3>
              <p>MPCourse</p>
              <p>Bogor, Jawa Barat</p>
              <p>Phone: 082298859671</p>
              <p>Email: admin@m-pedia.co.id</p>
            </div>
            <div class="invoice-body-header-right">
              <h3>Bill To</h3>
              <p>{{$orderHistory->user->name}}</p>
              <p>Phone: {{$orderHistory->user->phone}}</p>
              <p>Email: {{$orderHistory->user->email}}</p>
            </div>
          </div>

          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th>Price</th>
                <th>Fee</th>
                <th>Diskon</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
            
              <tr>
                <td>{{$orderHistory->course->name}}</td>
                <td>Rp. {{number_format($orderHistory->price)}}</td>
                <td>Rp. 0</td>
                <td>Rp. 0</td>
                <td>Rp. {{number_format($orderHistory->price)}}</td>
              </tr>
              
            </tbody>
          </table>

          <div class="footer">

            <div class="footer-color">
            
            </div>
          </div>


     </div>
</body>
</html>