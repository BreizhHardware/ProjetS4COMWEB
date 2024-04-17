<?php

require_once '../API/src/response.php';
// searchDoctor search doctor by name or specialty and return the result in JSON format
function searchDoctor($pdo, $type): void
{
    $queryvar = "%".$type."%";
    $query = $pdo->prepare("SELECT m_name, m_surname, m_postal, m_specialty, m_phone, m_id FROM medecin WHERE m_specialty ILIKE :type");
    $query->bindParam(':type', $queryvar);
    $query->execute();
    $result = $query->fetchAll();
    // Check if the query returned any result
    $count = 0;
    foreach($result as $row){
        $count++;
    }
    if($count == 0){
        $query = $pdo->prepare("SELECT m_name, m_surname, m_postal, m_specialty, m_phone, m_id FROM medecin WHERE m_name ILIKE :type");
        $query->bindParam(':type', $queryvar);
        $query->execute();
        $result = $query->fetchAll();
        $count = 0;
        foreach($result as $row){
            $count++;
        }
        // If the query returned no result return an 404 error
        if($count == 0){
            Response::HTTP404(['error' => "Aucun résultat"]);
        }
        // Else return the result with a 200 code
        else {
            Response::HTTP200($result);
        }
    }
    else {
        Response::HTTP200($result);
    }

}

// searchDoctorByLocation search doctor by location and if provided type and return the result in JSON format
function searchDoctorByLocation($pdo, $location, $type = null): void
{
    $postal = $location;

    if(strlen($location) != 2){
        $postal = substr($location, 0, 2) . '%';
    } else {
        $postal = $location . '%';
    }

    if($type == null){
        $query = $pdo->prepare("SELECT m_name, m_surname, m_postal, m_specialty, m_phone, m_id FROM medecin WHERE CAST(m_postal AS TEXT) LIKE :postal");
        $query->bindParam(':postal', $postal);
    } else {
        $query = $pdo->prepare("SELECT m_name, m_surname, m_postal, m_specialty, m_phone, m_id FROM medecin WHERE (m_specialty = :type OR m_name = :type) AND CAST(m_postal AS TEXT) LIKE :postal");
        $query->bindParam(':type', $type);
        $query->bindParam(':postal', $postal);
    }

    $query->execute();
    $result = $query->fetchAll();

    if(empty($result)){
        Response::HTTP404(['error' => "Aucun résultat"]);
    } else {
        Response::HTTP200($result);
    }
}

function getNumberOfRDVByMedecin($pdo, $id): void
{
    $query = $pdo->prepare("SELECT * FROM propose WHERE m_id = :id");
    $query->bindParam(':id', $id);
    $query->execute();
    $result = $query->fetchAll();
    $count = 0;
    foreach($result as $row){
        $count++;
    }
    if($count == 0){
        Response::HTTP404(['error' => "Aucun rendez-vous"]);
    }
    else {
        Response::HTTP200(['count' => $count]);
    }
}

?>