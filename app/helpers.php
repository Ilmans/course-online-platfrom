<?php 

function convertSecondsTohuman($seconds)
{
    // return like 2h 3m , not use seconds and if hours or minutes = 0 not show it
    // convert if $second = float to int

    if($seconds < 60){
        return $seconds . 's';
    }
   
    $hours = floor($seconds / 3600);
    $minutes = floor(($seconds / 60) % 60);
    $seconds = $seconds % 60;

    $human = '';
    if ($hours > 0) {
        $human .= $hours . 'h ';
    }
    if ($minutes > 0) {
        $human .= $minutes . 'm ';
    }
   
  
  

    return $human;
}



?>