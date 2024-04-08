<?php

require_once 'src/router.php';
require_once '../php/constants.php';
require_once '../php/db/dbconnect.php';
require_once '../php/db/Search.php';
require_once '../php/db/Login.php';
ini_set('display_errors', 1);
error_reporting(E_ALL);
$pdo = dbConnect();


$router = new Router();

$router->GET('/api/requests', ["test"], function($test){
    echo json_encode($test);
});

$router->GET('/api/search', ["type"], function($type){
    global $pdo;
    searchDoctor($pdo, $type);
});

/*
$router->GET('/api/search', ["type", "location"], function($type, $location){
    global $pdo;
    searchDoctorByLocation($pdo, $location, $type);
});

$router->GET('/api/search', ["location"], function($location){
    global $pdo;
    searchDoctorByLocation($pdo, $location);
});
*/
$router->POST('/api/requests', ["test"], function($test){
    echo json_encode($test);
});

$router->POST('/api/login/patient', ["mail", "password"], function($mail, $password){
    global $pdo;
    loginPatient::Login($pdo, $mail, $password);
});

$router->POST('/api/login/medecin', ["mail", "password"], function($mail, $password){
    global $pdo;
    loginMedecin::Login($pdo, $mail, $password);
});
$router->PUT('/api/requests', ["test"], function($test){
    echo json_encode($test);
});

$router->DELETE('/api/requests', ["test"], function($test){
    echo json_encode($test);
});

$router->run();
