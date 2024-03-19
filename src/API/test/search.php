<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);
require_once "../../php/constants.php";
require_once '../../php/db/dbconnect.php';
require_once '../../php/db/Search.php';
$pdo = dbConnect();
$request = $_SERVER['PATH_INFO'];
$request = explode('/', $request);
$requestRessource = array_shift($request);
$method = $_SERVER["REQUEST_METHOD"];


parse_str(file_get_contents("php://input"), $_PUT);

// Check if the request is a GET request and if the request is for a specific doctor or for a speciality or for a location
if ($method == "GET" && isset($_GET)){
    // Type is Either the name of a doctor or a Speciality
    if (isset($_GET['type'])){
        $type = $_GET['type'];
        if (isset($_GET['location'])){
            $location = $_GET['location'];
            $doctors = searchDoctorByLocation($pdo, $location, $type);
            echo json_encode($doctors);
        } else {
            $doctors = searchDoctor($pdo, $type);
            echo json_encode($doctors);
        }
    }
    // Location is the location of the doctor
    if (isset($_GET['location'])){
        $location = $_GET['location'];
        $doctors = searchDoctorByLocation($pdo, $location);
        echo json_encode($doctors);
    }
}
