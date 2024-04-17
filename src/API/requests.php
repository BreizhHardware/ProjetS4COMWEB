<?php

require_once 'src/router.php';
require_once '../php/constants.php';
require_once '../php/db/dbconnect.php';
require_once '../php/db/Search.php';
require_once '../php/db/Login.php';
require_once '../php/db/Signup.php';
require_once '../php/db/Calendrier.php';
require_once '../php/db/Patient.php';
require_once 'test/database.php';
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
$router->GET('/api/search-postal', ["postal"], function($postal){
    global $pdo;
    searchDoctorByLocation($pdo, $postal);
});

$router->GET('/api/search', ["type", "postal"], function($type, $postal){
    global $pdo;
    searchDoctorByLocation($pdo, $postal, $type);
});

$router->GET('/api/rdv', ["id"], function($id){
    global $pdo;
    getNumberOfRDVByMedecin($pdo, $id);
});

$router->GET('/api/rdv-available', ["id"], function($id){
    global $pdo;
    selectRDVTimeByID($pdo, $id);
});

$router->GET('/api/rdv-date', ["date", "id"], function($date, $id){
    global $pdo;
    selectRDVForDate($pdo, $date, $id);
});

$router->GET('/api/praticien', ["id"], function($id){
    global $pdo;
    getPraticienDetails($pdo, $id);
});

$router->PUT('/api/rdv', ["rdv_id", "patient_id"], function($rdv_id, $patient_id){
    global $pdo;
    takeRDV($pdo, $rdv_id, $patient_id);
});
$router->POST('/api/requests', ["test"], function($test){
    echo json_encode($test);
});

$router->POST('/api/login/patient', ["mail", "password"], function($mail, $password){
    global $pdo;
    loginPatient::Login($pdo, $mail, $password);
});

$router->PUT('/api/signup/patient', ["mail", "password", "name", "surname", "phone"], function($mail, $password, $name, $surname, $phone){
    global $pdo;
    SignupPatient::Insert($pdo, $mail, $password, $name, $surname, $phone);
});

$router->POST('/api/login/medecin', ["mail", "password"], function($mail, $password){
    global $pdo;
    loginMedecin::Login($pdo, $mail, $password);
});

$router->PUT('/api/signup/medecin', ["name", "surname", "mail", "password", "specialite", "phone", "postal"], function($name, $surname, $mail, $password, $specialite, $phone, $postal){
    global $pdo;
    SignupMedecin::insertMedecin($pdo, $name, $surname, $mail, $password, $specialite, $phone, $postal);
});

$router->PUT('/api/change/all', ["id", "currentPassword", "newPassword", "currentMail", "newMail", "currentPhone", "newPhone"], function($id, $currentPassword, $newPassword, $currentMail, $newMail, $currentPhone, $newPhone){
    global $pdo;
    Patient::updateAll($pdo, $id, $currentPassword, $newPassword, $currentPhone, $newPhone, $currentMail, $newMail);
});

$router->PUT('/api/change/mailphone', ["id", "currentMail", "newMail", "currentPhone", "newPhone"], function($id, $currentMail, $newMail, $currentPhone, $newPhone){
    global $pdo;
    Patient::updatePhoneAndMail($pdo, $id, $currentPhone, $newPhone, $currentMail, $newMail);
});

$router->PUT('/api/change/mailpassword', ["id", "currentMail", "newMail", "currentPassword", "newPassword"], function($id, $currentMail, $newMail, $currentPassword, $newPassword){
    global $pdo;
    Patient::updatePasswordAndMail($pdo, $id, $currentPassword, $newPassword, $currentMail, $newMail);
});

$router->PUT('/api/change/phonepassword', ["id", "currentPhone", "newPhone", "currentPassword", "newPassword"], function($id, $currentPhone, $newPhone, $currentPassword, $newPassword){
    global $pdo;
    Patient::updatePasswordAndPhone($pdo, $id, $currentPassword, $newPassword, $currentPhone, $newPhone);
});

$router->PUT('/api/change/password', ["id", "currentPassword", "newPassword"], function($id, $currentPassword, $newPassword){
    global $pdo;
    Patient::updatePassword($pdo, $id, $currentPassword, $newPassword);
});

$router->PUT('/api/change/phone', ["id", "currentPhone", "newPhone"], function($id, $currentPhone, $newPhone){
    global $pdo;
    Patient::updatePhone($pdo, $id, $currentPhone, $newPhone);
});

$router->PUT('/api/change/mail', ["id", "currentMail", "newMail"], function($id, $currentMail, $newMail){
    global $pdo;
    Patient::updateMail($pdo, $id, $currentMail, $newMail);
});

$router->PUT('/api/requests', ["test"], function($test){
    echo json_encode($test);
});

$router->DELETE('/api/requests', ["test"], function($test){
    echo json_encode($test);
});

$router->GET('/api/rdv-praticient', ["id"], function($id){
    global $pdo;
    dbRequestRdvPraticien($pdo, $id);
    //getAllLieux($pdo);
});

$router->GET('/api/rdv-praticient/getAllLieux', [], function(){
    global $pdo;
    getAllLieux($pdo);
});

$router->GET('/api/rdv-patient', ["id"], function($id){
    global $pdo;
    dbRequestRdvPatient($pdo, $id);
    getPastRdvByPatient($pdo, $id);
});

$router->DELETE('/api/delete-empty', ["id"], function($id){
    global $pdo;
    DeleteEmptyRdv($pdo, $id);
});

$router->DELETE('/api/cancel-rdv', ["id"], function($id){
    global $pdo;
    CancelRDV($pdo, $id);
});

$router->POST('/api/create-rdv', ["medID", "date", "time", "lieu"], function($medID, $date, $time, $lieu){
    global $pdo;
    CreateRDV($pdo, $medID, $date, $time, $lieu);
});

$router->run();
