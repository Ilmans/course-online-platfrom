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

function convertNumberToHuman($total) {

    $total = (int) $total;
    $k = 1000;
    $m = $k * 1000;
    $b = $m * 1000;
    $t = $b * 1000;

    if ($total < $k) {
        return $total;
    } else if ($total < $m) {
        return round($total / $k, 1) . 'k';
    } else if ($total < $b) {
        return round($total / $m, 1) . 'm';
    } else if ($total < $t) {
        return round($total / $b, 1) . 'b';
    } else {
        return round($total / $t, 1) . 't';
    }
}





?>