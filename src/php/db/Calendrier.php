<?php

require_once '../API/src/response.php';

function selectRDVTimeByID($pdo, $id): void
{
    // Display all the RDV from a medecin from today date
    $query = $pdo->prepare("SELECT * FROM propose WHERE m_id = :id");
    $query->bindParam(':id', $id);
    $query->execute();
    $result = $query->fetchAll();
    if (empty($result)) {
        Response::HTTP404(['error' => 'No RDV found']);
    }
    Response::HTTP200($result);
}


function selectRDVForDate($pdo, $date, $medecin): void
{
    $query = $pdo->prepare("SELECT rdv.rdv_id, rdv.rdv_date, l.l_adress, l.l_city, l.l_postal, m.m_id, m.m_name, m.m_surname, m.m_specialty, m.m_phone, rdv.rdv_time
                            FROM rendez_vous rdv
                                     JOIN public.propose p USING (rdv_id)
                                     JOIN public.lieu l ON rdv.l_id = l.l_id
                                     JOIN public.medecin m ON p.m_id = m.m_id
                            WHERE p.m_id = :m_id AND rdv.rdv_date = :date AND rdv.p_id IS NULL
                            ORDER BY rdv_time ASC;");
    $query->bindParam(':date', $date);
    $query->bindParam(':m_id', $medecin);
    $query->execute();
    $result = $query->fetchAll();
    if (empty($result)) {
        $query = $pdo->prepare("SELECT m_id, m_name, m_surname, m_specialty, m_phone, m_postal FROM medecin WHERE m_id = :id");
        $query->bindParam(':id', $medecin);
        $query->execute();
        $result = $query->fetchAll();
        // Put the result in a JSON format
        Response::HTTP200($result);
        return;
    }
    Response::HTTP200($result);
}

function getPraticienDetails($pdo, $id): void
{
    $query = $pdo->prepare("SELECT * FROM medecin WHERE m_id = :id");
    $query->bindParam(':id', $id);
    $query->execute();
    $result = $query->fetchAll();
    if (empty($result)) {
        Response::HTTP404(['error' => 'Praticien not found']);
    }
    Response::HTTP200($result);
}

function takeRDV($pdo, $rdv_id, $patient_id): void
{
    $query = $pdo->prepare("UPDATE rendez_vous SET p_id = :p_id WHERE rdv_id = :rdv_id");
    $query->bindParam(':p_id', $patient_id);
    $query->bindParam(':rdv_id', $rdv_id);
    $query->execute();
    Response::HTTP200(['success' => 'RDV taken']);
}

/*
function displayRDVForDate($pdo, $date, $medecin){
    $availableHours = selectRDVForDate($pdo, $date, $medecin);
    if(!$availableHours){
        echo '<p class="ms-5 mt-2 fw-bold">Aucun rendez-vous disponible</p>';
    }
    else{
        echo '<p class="ms-5 mt-2 fw-bold">Rendez-vous disponible :</p>';
        foreach ($availableHours as $hour){
            $hourValue = selectRDVTimeByID($pdo, $hour);
            $hourValue = substr($hourValue, 0, 5);
            $token = tokenDecode();
            $patient = $token[1];
            echo '<a href="./src/php/db/scripts/addRDVToDB.php?id='.$hour.'&patient='.$patient.'" class="btn btn-danger w-100">'.$hourValue.'</a>';
        }
    }
}




function DisplayMedecinCard($pdo, $medecin){
    $query = $pdo->prepare("SELECT * FROM medecin WHERE m_id = :id");
    $query->bindParam(':id', $medecin);
    $query->execute();
    $result = $query->fetchAll();
    foreach ($result as $row){
        echo '<div class="card mb-3">';
        echo '<div class="row g-0">';
        echo '<div class="col-md-4">';
        $imageUrl = 'https://thispersondoesnotexist.com';
        echo '<img src="' . $imageUrl . '" alt="doctor" class="img-fluid rounded-start" width="300" height="300">';
        echo '</div>';
        echo '<div class="col-md-8">';
        echo '<div class="card-body">';
        echo '<h5 class="card-title">'.$row['m_name'].' '.$row['m_surname'].'</h5>';
        echo '<h6 class="card-subtitle mb-2 text-body-secondary">'.$row['m_specialty'].'</h6>';
        echo '</div>';
        echo '</div>';
        echo '</div>';
        echo '</div>';
    }
}

function addRDVToDBThenRedirect($pdo, $rdv, $patient){
    $query = $pdo->prepare("UPDATE rendez_vous SET p_id = :p_id WHERE rdv_id = :rdv_id");
    $query->bindParam(':p_id', $patient);
    $query->bindParam(':rdv_id', $rdv);
    $query->execute();
    //Redirect to the rdv.php page
    echo '<meta http-equiv="refresh" content="0;URL=../../../rdv.php">';
}
*/

?>