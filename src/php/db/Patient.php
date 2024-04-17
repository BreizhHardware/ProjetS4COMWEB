<?php

class Patient {
    public static function getPatientFromId($pdo,$id) {
        $query = $pdo->prepare("SELECT * FROM patient WHERE p_id = :id");
        $query->bindParam(':id', $id);
        $query->execute();
        $result = $query->fetch(PDO::FETCH_ASSOC);
        return $result;
    }

    public static function getPatient($pdo,$mail) {
        $query = $pdo->prepare("SELECT * FROM patient WHERE p_mail = :mail");
        $query->bindParam(':mail', $mail);
        $query->execute();
        $result = $query->fetch(PDO::FETCH_ASSOC);
        return $result;
    }

    public static function GetRDV($pdo,$mail){
        $query = $pdo->prepare("SELECT * FROM rendez_vous WHERE p_mail = :mail");
        $query->bindParam(':mail', $mail);
        $query->execute();
        $result = $query->fetchAll(PDO::FETCH_ASSOC);
        return $result;

    }

    public static function updatePassword($pdo, $id, $currentpassword, $newpassword): void
    {
        $query = $pdo->prepare("SELECT p_password FROM patient WHERE p_id = :id");
        $query->bindParam(':id', $id);
        $query->execute();
        $result = $query->fetch(PDO::FETCH_ASSOC);
        $newpasswordencoded = password_hash($newpassword, PASSWORD_ARGON2ID);
        if(!password_verify($currentpassword, $result['p_password'])){
            Response::HTTP401(['message' => 'Current password is incorrect']);
            return;
        }
        if (password_verify($currentpassword, $result['p_password'])) {
            $query = $pdo->prepare("UPDATE patient SET p_password = :password WHERE p_id = :id");
            $query->bindParam(':password', $newpasswordencoded);
            $query->bindParam(':id', $id);
            $query->execute();
        }
        // Check if the current password is correct
        $query2 = $pdo->prepare("SELECT p_password FROM patient WHERE p_id = :id");
        $query2->bindParam(':id', $id);
        $query2->execute();
        $result2 = $query2->fetch(PDO::FETCH_ASSOC);
        if (password_verify($newpassword, $result2['p_password'])) {
            error_log("Password true");
            Response::HTTP201(['message' => 'Password updated']);
        }
        else {
            error_log("Password false");
            Response::HTTP401(['message' => 'Error updating password']);
        }
    }

    public static function updatePhone($pdo, $id, $currentphone, $newphone): void
    {
        $query = $pdo->prepare("SELECT p_phone FROM patient WHERE p_id = :id");
        $query->bindParam(':id', $id);
        $query->execute();
        $result = $query->fetch(PDO::FETCH_ASSOC);
        if ($currentphone == $result['p_phone']) {
            $query = $pdo->prepare("UPDATE patient SET p_phone = :phone WHERE p_id = :id");
            $query->bindParam(':phone', $newphone);
            $query->bindParam(':id', $id);
            $query->execute();
        }
        // Check if the current phone is correct
        $query = $pdo->prepare("SELECT p_phone FROM patient WHERE p_id = :id");
        $query->bindParam(':id', $id);
        $query->execute();
        $result = $query->fetch(PDO::FETCH_ASSOC);
        if ($newphone == $result['p_phone']) {
            Response::HTTP201(['message' => 'Phone updated']);
        }
        else {
            Response::HTTP401(['message' => 'Error updating phone']);
        }
    }

    public static function updateMail($pdo, $id, $currentmail, $newmail): void
    {
        $query = $pdo->prepare("SELECT p_mail FROM patient WHERE p_id = :id");
        $query->bindParam(':id', $id);
        $query->execute();
        $result = $query->fetch(PDO::FETCH_ASSOC);
        if ($currentmail == $result['p_mail']) {
            $query = $pdo->prepare("UPDATE patient SET p_mail = :mail WHERE p_id = :id");
            $query->bindParam(':mail', $newmail);
            $query->bindParam(':id', $id);
            $query->execute();
        }
        // Check if the current mail is correct
        $query = $pdo->prepare("SELECT p_mail FROM patient WHERE p_id = :id");
        $query->bindParam(':id', $id);
        $query->execute();
        $result = $query->fetch(PDO::FETCH_ASSOC);
        if ($newmail == $result['p_mail']) {
            Response::HTTP201(['message' => 'Mail updated']);
        }
        else {
            Response::HTTP401(['message' => 'Error updating mail']);
        }
    }

    public static function updatePasswordAndPhone($pdo, $id, $currentpassword, $newpassword, $currentphone, $newphone): void
    {
        $query = $pdo->prepare("SELECT p_password, p_phone FROM patient WHERE p_id = :id");
        $query->bindParam(':id', $id);
        $query->execute();
        $result = $query->fetch(PDO::FETCH_ASSOC);
        if (password_verify($currentpassword, $result['p_password']) && $currentphone == $result['p_phone']) {
            $newpasswordencoded = password_hash($newpassword, PASSWORD_ARGON2ID);
            $query = $pdo->prepare("UPDATE patient SET p_password = :password, p_phone = :phone WHERE p_id = :id");
            $query->bindParam(':password', $newpasswordencoded);
            $query->bindParam(':phone', $newphone);
            $query->bindParam(':id', $id);
            $query->execute();
        }
        // Check if the current password and phone are correct
        $query = $pdo->prepare("SELECT p_password, p_phone FROM patient WHERE p_id = :id");
        $query->bindParam(':id', $id);
        $query->execute();
        $result = $query->fetch(PDO::FETCH_ASSOC);
        if (password_verify($newpassword, $result['p_password']) && $newphone == $result['p_phone']) {
            Response::HTTP201(['message' => 'Password and phone updated']);
        }
        else {
            Response::HTTP401(['message' => 'Error updating password and phone']);
        }
    }

    public static function updatePasswordAndMail($pdo, $id, $currentpassword, $newpassword, $currentmail, $newmail): void
    {
        $query = $pdo->prepare("SELECT p_password, p_mail FROM patient WHERE p_id = :id");
        $query->bindParam(':id', $id);
        $query->execute();
        $result = $query->fetch(PDO::FETCH_ASSOC);
        if (password_verify($currentpassword, $result['p_password']) && $currentmail == $result['p_mail']) {
            $newpasswordencoded = password_hash($newpassword, PASSWORD_ARGON2ID);
            $query = $pdo->prepare("UPDATE patient SET p_password = :password, p_mail = :mail WHERE p_id = :id");
            $query->bindParam(':password', $newpasswordencoded);
            $query->bindParam(':mail', $newmail);
            $query->bindParam(':id', $id);
            $query->execute();
        }
        // Check if the current password and mail are correct
        $query = $pdo->prepare("SELECT p_password, p_mail FROM patient WHERE p_id = :id");
        $query->bindParam(':id', $id);
        $query->execute();
        $result = $query->fetch(PDO::FETCH_ASSOC);
        if (password_verify($newpassword, $result['p_password']) && $newmail == $result['p_mail']) {
            Response::HTTP201(['message' => 'Password and mail updated']);
        }
        else {
            Response::HTTP401(['message' => 'Error updating password and mail']);
        }
    }

    public static function updatePhoneAndMail($pdo, $id, $currentphone, $newphone, $currentmail, $newmail): void
    {
        $query = $pdo->prepare("SELECT p_phone, p_mail FROM patient WHERE p_id = :id");
        $query->bindParam(':id', $id);
        $query->execute();
        $result = $query->fetch(PDO::FETCH_ASSOC);
        if ($currentphone == $result['p_phone'] && $currentmail == $result['p_mail']) {
            $query = $pdo->prepare("UPDATE patient SET p_phone = :phone, p_mail = :mail WHERE p_id = :id");
            $query->bindParam(':phone', $newphone);
            $query->bindParam(':mail', $newmail);
            $query->bindParam(':id', $id);
            $query->execute();
        }
        // Check if the current phone and mail are correct
        $query = $pdo->prepare("SELECT p_phone, p_mail FROM patient WHERE p_id = :id");
        $query->bindParam(':id', $id);
        $query->execute();
        $result = $query->fetch(PDO::FETCH_ASSOC);
        if ($newphone == $result['p_phone'] && $newmail == $result['p_mail']) {
            Response::HTTP201(['message' => 'Phone and mail updated']);
        }
        else {
            Response::HTTP401(['message' => 'Error updating phone and mail']);
        }
    }

    public static function updateAll($pdo, $id, $currentpassword, $newpassword, $currentphone, $newphone, $currentmail, $newmail): void
    {
        $query = $pdo->prepare("SELECT p_password, p_phone, p_mail FROM patient WHERE p_id = :id");
        $query->bindParam(':id', $id);
        $query->execute();
        $result = $query->fetch(PDO::FETCH_ASSOC);
        $newpasswordencoded = password_hash($newpassword, PASSWORD_ARGON2ID);
        if(!password_verify($currentpassword, $result['p_password'])){
            Response::HTTP401(['message' => 'Current password is incorrect']);
        }
        if (password_verify($currentpassword, $result['p_password']) && $currentphone == $result['p_phone'] && $currentmail == $result['p_mail']) {
            $query = $pdo->prepare("UPDATE patient SET p_password = :password, p_phone = :phone, p_mail = :mail WHERE p_id = :id");
            $query->bindParam(':password', $newpasswordencoded);
            $query->bindParam(':phone', $newphone);
            $query->bindParam(':mail', $newmail);
            $query->bindParam(':id', $id);
            $query->execute();
        }
        // Check if the current password, phone and mail are correct
        $query = $pdo->prepare("SELECT p_password, p_phone, p_mail FROM patient WHERE p_id = :id");
        $query->bindParam(':id', $id);
        $query->execute();
        $result = $query->fetch(PDO::FETCH_ASSOC);
        if (password_verify($newpassword, $result['p_password']) && $newphone == $result['p_phone'] && $newmail == $result['p_mail']) {
            Response::HTTP201(['message' => 'All updated']);
        }
        else {
            if($newphone != $result['p_phone']){
                Response::HTTP401(['message' => 'Error updating phone']);
            }
            if($newmail != $result['p_mail']){
                Response::HTTP401(['message' => 'Error updating mail']);
            }
            if(!password_verify($newpassword, $result['p_password'])){
                Response::HTTP401(['message' => 'Error updating password']);
            }
        }
    }
}
?>