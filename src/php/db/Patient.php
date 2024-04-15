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
        if (password_verify($currentpassword, $result['p_password'])) {
            $newpassword = password_hash($newpassword, PASSWORD_ARGON2ID);
            $query = $pdo->prepare("UPDATE patient SET p_password = :password WHERE p_id = :id");
            $query->bindParam(':password', $newpassword);
            $query->bindParam(':id', $id);
            $query->execute();
        }
        // Check if the current password is correct
        $query = $pdo->prepare("SELECT p_password FROM patient WHERE p_id = :id");
        $query->bindParam(':id', $id);
        $query->execute();
        $result = $query->fetch(PDO::FETCH_ASSOC);
        if (password_verify($newpassword, $result['p_password'])) {
            Response::HTTP200(['message' => 'Password updated']);
        }
        else {
            Response::HTTP400(['message' => 'Error updating password']);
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
            Response::HTTP200(['message' => 'Phone updated']);
        }
        else {
            Response::HTTP400(['message' => 'Error updating phone']);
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
            Response::HTTP200(['message' => 'Mail updated']);
        }
        else {
            Response::HTTP400(['message' => 'Error updating mail']);
        }
    }

    public static function updatePasswordAndPhone($pdo, $id, $currentpassword, $newpassword, $currentphone, $newphone): void
    {
        Patient::updatePassword($pdo, $id, $currentpassword, $newpassword);
        Patient::updatePhone($pdo, $id, $currentphone, $newphone);
    }

    public static function updatePasswordAndMail($pdo, $id, $currentpassword, $newpassword, $currentmail, $newmail): void
    {
        Patient::updatePassword($pdo, $id, $currentpassword, $newpassword);
        Patient::updateMail($pdo, $id, $currentmail, $newmail);
    }

    public static function updatePhoneAndMail($pdo, $id, $currentphone, $newphone, $currentmail, $newmail): void
    {
        Patient::updatePhone($pdo, $id, $currentphone, $newphone);
        Patient::updateMail($pdo, $id, $currentmail, $newmail);
    }

    public static function updateAll($pdo, $id, $currentpassword, $newpassword, $currentphone, $newphone, $currentmail, $newmail): void
    {
        Patient::updatePassword($pdo, $id, $currentpassword, $newpassword);
        Patient::updatePhone($pdo, $id, $currentphone, $newphone);
        Patient::updateMail($pdo, $id, $currentmail, $newmail);
    }
}
?>