<?php

//require_once '../../API/src/response.php';
/*
class LoginPatient {

    public static function checkMail($pdo, $mail) {
        $query = $pdo->prepare("SELECT COUNT(*) as count FROM patient WHERE p_mail = :mail");
        $query->bindParam(':mail', $mail);
        $query->execute();
        $result = $query->fetch(PDO::FETCH_ASSOC);

        if ($result['count'] == 0) {
            return false;
        } else {
            return true;
        }
    }

    public static function Login($pdo,$mail,$password) {
        
        if(LoginPatient::checkMail($pdo,$mail)){
            $query = $pdo->prepare("SELECT p_id,p_password FROM patient where p_mail = :mail");
            $query->bindParam(':mail', $mail);
            $query->execute();
            $result = $query->fetch(PDO::FETCH_ASSOC);

            if(password_verify($password,$result['p_password'])){
                echo "Login success";
                return $result['p_id'];
            } else {
                echo "Login failed";
                return false;
            }

        } else {
            echo "Mail not found";
            return false;
        }
    }


}

class LoginMedecin {


    public static function checkMail($pdo, $mail) {
        $query = $pdo->prepare("SELECT COUNT(*) as count FROM medecin WHERE m_mail = :mail");
        $query->bindParam(':mail', $mail);
        $query->execute();
        $result = $query->fetch(PDO::FETCH_ASSOC);

        if ($result['count'] == 0) {
            return false;
        } else {
            return true;
        }
    }

    public static function Login($pdo,$mail,$password) {

        if(LoginMedecin::checkMail($pdo,$mail)){
            $query = $pdo->prepare("SELECT m_id, m_password FROM medecin where m_mail = :mail");
            $query->bindParam(':mail', $mail);
            $query->execute();
            $result = $query->fetch(PDO::FETCH_ASSOC);

            if(password_verify($password,$result['m_password'])){
                echo "Login success";
                return $result['m_id'];
            } else {
                echo "Login failed";
                return false;
            }

        } else {
            echo "Mail not found";
            return false;
        }
    }
}

*/

class LoginPatient {
     public static function checkMail($pdo, $mail) : bool
     {
        $query = $pdo->prepare("SELECT COUNT(*) as count FROM patient WHERE p_mail = :mail");
        $query->bindParam(':mail', $mail);
        $query->execute();
        $result = $query->fetch(PDO::FETCH_ASSOC);

        if ($result['count'] == 0) {
            Response::HTTP404(['message' => 'Mail not found']);
            return false;
        } else {
            return true;
        }
    }

    public static function Login($pdo,$mail,$password) : void
    {
        if(LoginPatient::checkMail($pdo,$mail)){
            $query = $pdo->prepare("SELECT p_id,p_password,p_name,p_surname,p_mail,p_phone FROM patient where p_mail = :mail");
            $query->bindParam(':mail', $mail);
            $query->execute();
            $result = $query->fetch(PDO::FETCH_ASSOC);

            if(password_verify($password,$result['p_password'])){
                Response::HTTP200(['message' => 'Login success', 'token' => base64_encode(bin2hex("patient:".strval($result['p_id']).":".$result['p_name'].":".$result['p_surname'].":".$result['p_mail'].":".$result['p_phone']))]);
            } else {
                Response::HTTP401(['message' => 'Login failed', 'token' => 0]);
            }
        }
    }
}

class LoginMedecin {
    public static function checkMail($pdo, $mail) : bool
    {
        $query = $pdo->prepare("SELECT COUNT(*) as count FROM medecin WHERE m_mail = :mail");
        $query->bindParam(':mail', $mail);
        $query->execute();
        $result = $query->fetch(PDO::FETCH_ASSOC);

        if ($result['count'] == 0) {
            Response::HTTP404(['message' => 'Mail not found']);
            return false;
        } else {
            return true;
        }
    }

    public static function Login($pdo,$mail,$password) : void
    {
        if(LoginMedecin::checkMail($pdo,$mail)){
            $query = $pdo->prepare("SELECT m_id, m_password,m_name,m_surname,m_mail FROM medecin where m_mail = :mail");
            $query->bindParam(':mail', $mail);
            $query->execute();
            $result = $query->fetch(PDO::FETCH_ASSOC);

            if(password_verify($password,$result['m_password'])){
                Response::HTTP200(['message' => 'Login success', 'token' => base64_encode(bin2hex("medecin:".strval($result['m_id']).":".$result['m_name'].":".$result['m_surname'].":".$result['m_mail']))]);
            } else {
                Response::HTTP401(['message' => 'Login failed', 'token' => 0]);
            }
        }
    }
}
?>

