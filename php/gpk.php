<?php 
if (isset($_GET['usr'])) {
    $adrt = '../newhome/user/'.$_GET['usr'].'.json';
    $myfile3 = fopen($adrt, "r") or die("Unable to open file!");
    $json3 = fread($myfile3,filesize($adrt));
    $scoresr = json_decode( $json3, true );
    fclose($myfile3);

    echo json_encode($scoresr);
}
?>