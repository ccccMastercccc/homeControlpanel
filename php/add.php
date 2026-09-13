<?php 
if (isset($_GET['usr']) && isset($_GET['ad']) && isset($_GET['nma'])) {
    $adrt = '../newhome/user/'.$_GET['usr'].'.json';
    $myfile3 = fopen($adrt, "r") or die("Unable to open file!");
    $json3 = fread($myfile3,filesize($adrt));
    $scoresr = json_decode( $json3, true );
    $scores = array('value' => $_GET['ad'], 'name' => $_GET['nma'], 'id' => rand(100000,999999));
    $scoresr[]=$scores; 
    $json = json_encode($scoresr);
    fclose($myfile3);

    $myfile = fopen($adrt, "w") or die("Unable to open file!");
    fwrite($myfile, $json);
    fclose($myfile);

    $scoresback = array('value' => $_GET['ad'], 'name' => $_GET['nma'], 'isodd' => count(json_decode($json, true)));
    echo json_encode($scoresback);
}
?>