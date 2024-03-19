<?php
/*
function search($pdo, $nom, $postal){
    if($_POST["nom"] == null && $_POST["postal"] == null){
        echo '<p class="ms-5 mt-2 fw-bold">Veuillez entrer un nom ou un lieu</p>';
    }
    else if($_POST['postal'] == null){
        $query = $pdo->prepare("SELECT * FROM medecin WHERE m_name = :nom");
        $query->bindParam(':nom', $_POST['nom']);
        $query->execute();
        $result = $query->fetchAll();

        if($result == null){
            $query = $pdo->prepare("SELECT * FROM medecin WHERE m_specialty = :specialite");
            $query->bindParam(':specialite', $_POST['nom']);
            $query->execute();
            $result = $query->fetchAll();
        }

        $count = 0;
        foreach($result as $row){
            $count++;
        }

        echo '<p class="ms-5 mt-2 fw-bold">'.$count.' Résultats</p>';

        if($count == 0){
            echo '<p class="ms-5 mt-2 fw-bold">Aucun résultat</p>';
        }
        else{
            echo '<div class="d-flex flex-row flex-wrap mx-5 gap-5">';
            foreach($result as $row){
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
                $query = $pdo->prepare("SELECT * FROM propose WHERE m_id = :id");
                $query->bindParam(':id', $row['m_id']);
                $query->execute();
                $result = $query->fetchAll();
                $count = 0;
                foreach($result as $row2){
                    $count++;
                }
                echo '<p class="card-text">Disponiblilité :'. $count .'</p>';
                echo '<form method="post" action="../../../calendrier.php">';
                echo '<input type="hidden" name="id" id="id" value="'.$row['m_id'].'">';
                echo '<input type="hidden" name="start" id="start" value="'.date("Y-m-d").'">';
                echo '<button type="submit" class="btn btn-danger">Prendre rendez-vous</button>';
                echo '</form>';
                echo '</div>';
                echo '</div>';
                echo '</div>';
                echo '</div>';
            }
            echo '</div>';
        }
    }
    else if($_POST['nom'] == null){
        if(strlen($_POST['postal']) != 5){
            $postal = substr($_POST['postal'], 0, 2);
            $postal = $postal.'%';
            $query = $pdo->prepare("SELECT * FROM medecin WHERE CAST(m_postal AS TEXT) LIKE :postal");
            $query->bindParam(':postal', $postal);
            $query->execute();
            $result = $query->fetchAll();

            $count = 0;
            foreach($result as $row){
                $count++;
            }

            echo '<p class="ms-5 mt-2 fw-bold">'.$count.' Résultats</p>';

            if($count == 0){
                echo '<p class="ms-5 mt-2 fw-bold">Aucun résultat</p>';
            }
            else{
                echo '<div class="d-flex flex-row flex-wrap mx-5 gap-5">';
                foreach($result as $row){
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
                    echo '<p class="card-text">Disponiblilité :'. $count .'</p>';
                    echo '<form method="post" action="../../../calendrier.php">';
                    echo '<input type="hidden" name="id" id="id" value="'.$row['m_id'].'">';
                    echo '<input type="hidden" name="start" id="start" value="'.date("Y-m-d").'">';
                    echo '<button type="submit" class="btn btn-danger">Prendre rendez-vous</button>';
                    echo '</form>';
                    echo '</div>';
                    echo '</div>';
                    echo '</div>';
                    echo '</div>';
                }
                echo '</div>';
            }
        }
        else{
            $query = $pdo->prepare("SELECT * FROM medecin WHERE m_postal = :postal");
            $query->bindParam(':postal', $_POST['postal']);
            $query->execute();
            $result = $query->fetchAll();

            $count = 0;
            foreach($result as $row){
                $count++;
            }

            echo '<p class="ms-5 mt-2 fw-bold">'.$count.' Résultats</p>';

            if($count == 0){
                echo '<p class="ms-5 mt-2 fw-bold">Aucun résultat</p>';
            }
            else{
                echo '<div class="d-flex flex-row flex-wrap mx-5 gap-5">';
                foreach($result as $row){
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
                    echo '<p class="card-text">Disponiblilité :'. $count .'</p>';
                    echo '<form method="post" action="../../../calendrier.php">';
                    echo '<input type="hidden" name="id" id="id" value="'.$row['m_id'].'">';
                    echo '<input type="hidden" name="start" id="start" value="'.date("Y-m-d").'">';
                    echo '<button type="submit" class="btn btn-danger">Prendre rendez-vous</button>';
                    echo '</form>';
                    echo '</div>';
                    echo '</div>';
                    echo '</div>';
                    echo '</div>';
                }
                echo '</div>';
            }
        }
    }
    else {
        if(strlen($_POST['postal']) != 5){
            $postal = substr($_POST['postal'], 0, 2);
            $postal = $postal.'%';
            $query = $pdo->prepare("SELECT * FROM medecin WHERE CAST(m_postal AS TEXT) LIKE :postal AND m_name = :nom");
            $query->bindParam(':postal', $postal);
            $query->bindParam(':nom', $_POST['nom']);
            $query->execute();
            $result = $query->fetchAll();
        }
        else{
            $query = $pdo->prepare("SELECT * FROM medecin WHERE m_name = :nom AND m_postal = :postal");
            $query->bindParam(':nom', $_POST['nom']);
            $query->bindParam(':postal', $_POST['postal']);
            $query->execute();
            $result = $query->fetchAll();
        }
        if ($result == null) {
            if(strlen($_POST['postal']) != 5){
                $postal = substr($_POST['postal'], 0, 2);
                $postal = $postal.'%';
                $query = $pdo->prepare("SELECT * FROM medecin WHERE CAST(m_postal AS TEXT) LIKE :postal AND m_specialty = :specialite");
                $query->bindParam(':postal', $postal);
                $query->bindParam(':specialite', $_POST['nom']);
                $query->execute();
                $result = $query->fetchAll();
            }
            else{
                $query = $pdo->prepare("SELECT * FROM medecin WHERE m_specialty = :specialite AND m_postal = :postal");
                $query->bindParam(':specialite', $_POST['nom']);
                $query->bindParam(':postal', $_POST['postal']);
                $query->execute();
                $result = $query->fetchAll();
            }
        }

        $count = 0;
        foreach ($result as $row) {
            $count++;
        }

        echo '<p class="ms-5 mt-2 fw-bold">' . $count . ' Résultats</p>';

        if ($count == 0) {
            echo '<p class="ms-5 mt-2 fw-bold">Aucun résultat</p>';
        } else {
            echo '<div class="d-flex flex-row flex-wrap mx-5 gap-5">';
            foreach ($result as $row) {
                echo '<div class="card mb-3">';
                echo '<div class="row g-0">';
                echo '<div class="col-md-4">';
                $imageUrl = 'https://thispersondoesnotexist.com';
                echo '<img src="' . $imageUrl . '" alt="doctor" class="img-fluid rounded-start" width="300" height="300">';
                echo '</div>';
                echo '<div class="col-md-8">';
                echo '<div class="card-body">';
                echo '<h5 class="card-title">' . $row['m_name'] . ' ' . $row['m_surname'] . '</h5>';
                echo '<h6 class="card-subtitle mb-2 text-body-secondary">' . $row['m_specialty'] . '</h6>';
                echo '<p class="card-text">Disponiblilité :'. $count .'</p>';
                echo '<form method="post" action="../../../calendrier.php">';
                echo '<input type="hidden" name="id" id="id" value="'.$row['m_id'].'">';
                echo '<input type="hidden" name="start" id="start" value="'.date("Y-m-d").'">';
                echo '<button type="submit" class="btn btn-danger">Prendre rendez-vous</button>';
                echo '</form>';
                echo '</div>';
                echo '</div>';
                echo '</div>';
                echo '</div>';
            }
            echo '</div>';
        }
    }
}


*/
// searchDoctor search doctor by name or specialty and return the result in JSON format
function searchDoctor($pdo, $type): bool|string
{
    $query = $pdo->prepare("SELECT * FROM medecin WHERE m_specialty = :type");
    $query->bindParam(':type', $type);
    $query->execute();
    $result = $query->fetchAll();
    // Check if the query returned any result
    $count = 0;
    foreach($result as $row){
        $count++;
    }
    if($count == 0){
        $query = $pdo->prepare("SELECT * FROM medecin WHERE m_name = :type");
        $query->bindParam(':type', $type);
        $query->execute();
        $result = $query->fetchAll();
        $count = 0;
        foreach($result as $row){
            $count++;
        }
        // If the query returned no result return an 404 error
        if($count == 0){
            http_response_code(404);
            // Return the json_encode array
            return json_encode(array("message" => "Aucun résultat"));
        }
        // Else return the result with a 200 code
        else {
            http_response_code(200);
            // Return the json_encode array
            return json_encode($result);
        }
    }
    else {
        http_response_code(200);
        return json_encode($result);
    }
}

// searchDoctorByLocation search doctor by location and if provided type and return the result in JSON format
function searchDoctorByLocation($pdo, $location, $type = null): bool|string
{
    // Check if the postal code is 2 long if so add a % to the end of the postal code and if not add a % to the end of the first 2 characters of the postal code
    if(strlen($location) != 2){
        $postal = substr($location, 0, 2);
        $postal = $postal.'%';
    }
    else{
        $postal = $location.'%';
    }
    if($type == null){
        $query = $pdo->prepare("SELECT * FROM medecin WHERE CAST(m_postal AS TEXT) LIKE :postal");
        $query->bindParam(':location', $postal);
        $query->execute();
        $result = $query->fetchAll();
        $count = 0;
        foreach($result as $row){
            $count++;
        }
        if($count == 0){
            http_response_code(404);
            return json_encode(array("message" => "Aucun résultat"));
        }
        else {
            http_response_code(200);
            return json_encode($result);
        }
    }
    else{
        $query = $pdo->prepare("SELECT * FROM medecin WHERE m_specialty = :type AND CAST(m_postal AS TEXT) LIKE :location");
        $query->bindParam(':location', $postal);
        $query->bindParam(':type', $type);
        $query->execute();
        $result = $query->fetchAll();
        $count = 0;
        foreach($result as $row){
            $count++;
        }
        if($count == 0){
            $query = $pdo->prepare("SELECT * FROM medecin WHERE m_name = :type AND CAST(m_postal AS TEXT) LIKE :location");
            $query->bindParam(':location', $postal);
            $query->bindParam(':type', $type);
            $query->execute();
            $result = $query->fetchAll();
            $count = 0;
            foreach($result as $row){
                $count++;
            }
            if($count == 0){
                http_response_code(404);
                return json_encode(array("message" => "Aucun résultat"));
            }
            else {
                http_response_code(200);
                return json_encode($result);
            }
        }
        else {
            http_response_code(200);
            return json_encode($result);
        }
    }
}

?>