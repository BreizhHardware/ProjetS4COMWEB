<?php

require_once 'src/router.php';
require_once '../php/constants.php';
require_once '../php/db/dbconnect.php';
require_once '../php/db/Search.php';
require_once '../php/db/Calendrier.php';
ini_set('display_errors', 1);
error_reporting(E_ALL);
$pdo = dbConnect();


$router = new Router();

$router->GET('/api/requests', ["test"], function($test){
    echo json_encode($test);
});

$router->GET('/api/search-type', ["type"], function($type){
    global $pdo;
    searchDoctor($pdo, $type);
});

$router->GET('/api/search-location', ["location"], function($location){
    global $pdo;
    searchDoctorByLocation($pdo, $location);
});

$router->GET('/api/search', ["type", "location"], function($type, $location){
    global $pdo;
    searchDoctorByLocation($pdo, $location, $type);
});

$router->GET('/api/rdv-time', ["id"], function($id){
    global $pdo;
    selectRDVTimeByID($pdo, $id);
});

$router->GET('/api/rdv-date', ["date", "id"], function($date, $id){
    global $pdo;
    selectRDVForDate($pdo, $date, $id);
});

$router->POST('/api/requests', ["test"], function($test){
    echo json_encode($test);
});

$router->PUT('/api/requests', ["test"], function($test){
    echo json_encode($test);
});

$router->DELETE('/api/requests', ["test"], function($test){
    echo json_encode($test);
});

$router->run();
