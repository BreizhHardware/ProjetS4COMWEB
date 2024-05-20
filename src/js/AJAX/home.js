import {TokenDecode} from "./lib.js";
import {attachSearchEventListener, removeSearchTopBar} from "./search.js";
import {displayAlert} from "./alert.js";
import {attachLoginPraticienDisplayEventListener, attachLoginUserDisplayEventListener, attachDisconnectEventListener} from "./login.js";
import {ButtonShowRdvPraticient} from "./rdv-praticien.js";
import {ButtonShowRdvPatient} from "./rdv-patient.js";
console.log("home.js loaded");

function displayHomeTopBar() {
    let topbar = document.getElementById("topbar");
    topbar.innerHTML = "";
    if(sessionStorage.getItem("token") === null) {
        topbar.innerHTML = `
        <div id="topInfo">
                    <a id="home">
                        <p id="DoctISEN" class="top-0 position-fixed">
                            Doct'ISEN
                        </p>
                    </a>
                    <div class="d-flex position-fixed end-0 flex-row align-items-center gap-3 mt-2 top-0">
                        <button type="button" class="btn btn-danger" style="top: 0.4375em;" id="login-praticien">Vous êtes praticien ?</button> <button type="button" class="btn btn-danger" style="top: 0.4375em;" id="login-user">Se connecter</button><p>   </p>
                    </div>
                </div>
                <div id="searchbar"></div>
                `;
        attachLoginUserDisplayEventListener();
        attachLoginPraticienDisplayEventListener();
    }
    else {
        let token = sessionStorage.getItem("token");
        let user = TokenDecode(token);
        const   mailMD5 = CryptoJS.MD5(user.mail);
        if(user.type === "patient") {
            topbar.innerHTML = `
            <div id="topInfo">
                        <a id="home">
                            <p id="DoctISEN" class="top-0 position-fixed">
                                Doct'ISEN
                            </p>
                        </a>
                        <div class="d-flex position-fixed end-0 flex-row align-items-center gap-3 mt-2 top-0">
                            <img src="https://www.gravatar.com/avatar/${mailMD5}?s=64" alt="avatar" id="avatar" style="width: 14.3%; height: auto; border-radius: 50%">
                            <div class="dropdown">
                                <a class="text-white dropdown-toggle" id="user-name-dropdown" data-bs-toggle="dropdown">${user.name} ${user.surname}</a>
                                <div class="dropdown-menu">
                                    <button class="dropdown-item" id="user-name-disconect">Déconnexion</button>
                                    <button class="dropdown-item z-3" id="user-name-profile">Profil</button>    
                                </div>
                            </div>
                            <p class="text-white fw-bold link-underline-opacity-75-hover link-underline link-underline-opacity-0 link-offset-3-hover link-underline-light mt-3" id="user-calendar">Mes rendez-vous</p>
                        </div>
            </div>
            <div id="searchbar"></div>`;
            attachDisconnectEventListener();
            attachProfileEventListener();
            horizontalDropdown();
        }
        else if (user.type === "medecin") {
            topbar.innerHTML = `
                <div id="topInfo">
                            <a id="home">
                                <p id="DoctISEN" class="top-0 position-fixed">
                                    Doct'ISEN
                                </p>
                            </a>
                            <div class="d-flex position-fixed end-0 flex-row align-items-center gap-3 mt-2 top-0">
                                <img src="https://www.gravatar.com/avatar/${mailMD5}?s=64" alt="avatar" id="avatar" style="width: 14.3%; height: auto; border-radius: 50%">
                                <div class="dropdown">
                                    <a class="text-white dropdown-toggle" id="user-name-dropdown" data-bs-toggle="dropdown">${user.name} ${user.surname}</a>
                                    <div class="dropdown-menu">
                                        <button class="dropdown-item" id="user-name-disconect">Déconnexion</button>
                                        <button class="dropdown-item z-3" id="user-name-profile">Profil</button>    
                                    </div>
                                </div>
                                <p class="text-white fw-bold link-underline-opacity-75-hover link-underline link-underline-opacity-0 link-offset-3-hover link-underline-light mt-3" id="praticien-calendar">Mes rendez-vous practicien</p>
                            </div>
                </div>
                <div id="searchbar"></div>`;
            attachDisconnectEventListener();
            attachProfileEventListener();
            horizontalDropdown();
        }
        else {
            topbar.innerHTML = `
                <div id="topInfo">
                    <p class="alert-danger">Erreur</p>
                </div>`;
        }
    }
}

function displayHome(text) {
    removeSearchTopBar();
    displayHomeTopBar();
    let container = document.getElementById("content");
    container.classList = "";
    container.innerHTML = "";
    container.innerHTML = `
    <div style="background-color: red; height: 50vh;">
                <div class="d-flex justify-content-center align-items-center" style="background-color: red;" id="Alert"></div>
                <img src="src/img/img_index.png" alt="img_index" id="img_index">
                <div id="rdv">
                    <p class="text-white fw-bold fs-3">Trouvez un rendez vous avec un medecin</p>
                    <form action="" class="input-group" method="post">
                        <input type="text" aria-label="First name" class="form-control" id="nom" name="nom" placeholder="Nom, spécialité">
                        <input type="text" aria-label="Last name" class="form-control" id="postal" name="postal" placeholder="Où ?">
                        <button class="btn btn-success" type="submit" id="recherche">Rechercher</button>
                    </form>
                </div>
                <div class="d-flex justify-content-center gap-5 w-100" id="cardPos">
                    <div class="card" style="width: 18rem;">
                        <div class="card-body">
                            <h5 class="card-title">Information</h5>
                            <h6 class="card-subtitle mb-2 text-body-secondary">Ligue contre le cancer</h6>
                            <p class="card-text">Mois sans tabac: c’est le moment d’arrêter !</p>
                        </div>
                    </div>
                    <div class="card" style="width: 18rem;">
                        <div class="card-body">
                            <h5 class="card-title">Information</h5>
                            <h6 class="card-subtitle mb-2 text-body-secondary">Pharmacie Sanchez</h6>
                            <p class="card-text">Le rôle du phramacien évolue: Venez nous voir.</p>
                        </div>
                    </div>
                    <div class="card" style="width: 18rem;">
                        <div class="card-body">
                            <h5 class="card-title">Information</h5>
                            <h6 class="card-subtitle mb-2 text-body-secondary">Doct’ISEN</h6>
                            <p class="card-text">Un empechement: Prevenez votre soignant.</p>
                        </div>
                    </div>
                </div>
            </div>
            <footer class="fixed-bottom m-2 mx-4">
                <p>Recherche de praticiens</p>
                <p>Doct’ISEN, 33 QUATER Av. du Champ de Manœuvre, 44470 Carquefou</p>
                <p class="text-secondary">Conditions générales d'utilisation • Conditions d'utilisation du site Doct'ISEN • Politique relative à la protection des données personnelles • Politique en matière de cookies • Gestion des cookies et consentement • Règles de référencement • Mentions légales</p>
                <p class="text-secondary">Annuaire des médecins du CNOM • Annuaire des chirurgiens-dentistes de l'ONCD • Ordre National des Médecins • Ordre National des Chirurgiens-Dentistes</p>
            </footer>`;
    attachSearchEventListener();
    attachLoginUserDisplayEventListener();
    ButtonShowRdvPraticient();
    ButtonShowRdvPatient();
    if(text !== ""){
        displayAlert(text);
    }
}

function displayProfile() {
    let user = TokenDecode(sessionStorage.getItem("token"));
    if (user !== null) {
        let container = document.getElementById("content");
        container.innerHTML = "";
        container.innerHTML = `
        <div class="d-flex flex-column justify-content-center text-center w-100">
            <h2>Profile</h2>
            <form id="profile-form" class="h-100 d-flex flex-column gap-3 justify-content-center text-center w-50 mx-25">
                <label for="name" class="form-label">Nom:</label>
                <input type="text" id="name" name="name" value="${user.name}" class="form-control" readonly>
                
                <label for="surname" class="form-label">Prénom:</label>
                <input type="text" id="surname" name="surname" value="${user.surname}" class="form-control" readonly>
                
                <label for="mail" class="form-label">Mail:</label>
                <input type="email" id="mail" name="mail" value="${user.mail}" class="form-control" readonly>
                
                <label for="new-mail" class="form-label">Nouveau mail:</label>
                <input type="email" id="new-mail" name="new-mail" class="form-control">                
                
                <label for="password" class="form-label">Mot de passe actuel:</label>
                <input type="password" id="password" name="password" class="form-control">
                
                <label for="new-password" class="form-label">Nouveau mot de passe:</label>
                <input type="password" id="new-password" name="new-password" class="form-control">
                
                <label for="phone" class="form-label">Current Phone Number:</label>
                <input type="tel" id="phone" name="phone" value="${user.phone}" class="form-control" readonly>
                
                <label for="new-phone" class="form-label">New Phone Number:</label>
                <input type="tel" id="new-phone" name="new-phone" class="form-control">
                
                <input type="submit" value="Submit" class="btn btn-danger">
            </form>
        </div>`;

        document.getElementById("profile-form").addEventListener("submit", function (event) {
            event.preventDefault();
            let currentPassword = document.getElementById("password").value;
            let newPassword = document.getElementById("new-password").value;
            let currentMail = document.getElementById("mail").value;
            let newMail = document.getElementById("new-mail").value;
            let currentPhone = document.getElementById("phone").value;
            let newPhone = document.getElementById("new-phone").value;
            changePasswordMailAndPhone(currentPassword, newPassword, currentMail, newMail, currentPhone, newPhone);
        });
    }
    attachReturnHomeEventListener();
    attachProfileEventListener();
    horizontalDropdown();
}

function changePasswordMailAndPhone(currentPassword, newPassword, currentMail, newMail, currentPhone, newPhone) {
    let user = TokenDecode(sessionStorage.getItem("token"));
    if (currentPassword && newPassword){
        if (currentPhone && newPhone){
            if(currentMail && newMail) {
                let data = "id=" + user.id + "&currentMail=" + currentMail + "&newMail=" + newMail + "&currentPhone=" + currentPhone + "&newPhone=" + newPhone + "&currentPassword=" + currentPassword + "&newPassword=" + newPassword;
                ajaxRequest('PUT', "src/API/requests.php/api/change/all", function (data) {
                    sessionStorage.clear();
                    displayHome("Profile mis à jour, veuillez vous reconnecter");
                }, data);
                return;
            }
            let data = "id=" + user.id + "&currentPhone=" + currentPhone + "&newPhone=" + newPhone + "&currentPassword=" + currentPassword + "&newPassword=" + newPassword;
            ajaxRequest('PUT', "src/API/requests.php/api/change/phonepassword", function (data) {
                sessionStorage.clear();
                displayHome("Profile mis à jour, veuillez vous reconnecter");
            }, data);
            return;
        }
        if (currentMail && newMail){
            let data = "id=" + user.id + "&currentMail=" + currentMail + "&newMail=" + newMail + "&currentPassword=" + currentPassword + "&newPassword=" + newPassword;
            ajaxRequest('PUT', "src/API/requests.php/api/change/mailpassword", function (data) {
                sessionStorage.clear();
                displayHome("Profile mis à jour, veuillez vous reconnecter")
            }, data);
            return;
        }
        let data = "id=" + user.id + "&currentPassword=" + currentPassword + "&newPassword=" + newPassword;
        ajaxRequest('PUT', "src/API/requests.php/api/change/password", function (data) {
            sessionStorage.clear();
            displayHome("Profile mis à jour, veuillez vous reconnecter")
        }, data);
        return;
    }
    if (currentPhone && newPhone){
        if(currentMail && newMail) {
            let data = "id=" + user.id + "&currentMail=" + currentMail + "&newMail=" + newMail + "&currentPhone=" + currentPhone + "&newPhone=" + newPhone;
            ajaxRequest('PUT', "src/API/requests.php/api/change/mailphone", function (data) {
                sessionStorage.clear();
                displayHome("Profile mis à jour, veuillez vous reconnecter")
            }, data);
            return;
        }
        let data = "id=" + user.id + "&currentPhone=" + currentPhone + "&newPhone=" + newPhone;
        ajaxRequest('PUT', "src/API/requests.php/api/change/phone", function (data) {
            sessionStorage.clear();
            displayHome("Profile mis à jour, veuillez vous reconnecter")
        }, data);
        return;
    }
    if(currentMail && newMail) {
        let data = "id=" + user.id + "&currentMail=" + currentMail + "&newMail=" + newMail;
        ajaxRequest('PUT', "src/API/requests.php/api/change/mail", function (data) {
            sessionStorage.clear();
            displayHome("Profile mis à jour, veuillez vous reconnecter");
        }, data);
        return;
    }
}

function attachProfileEventListener() {
    try {
        document.getElementById("user-name-profile").addEventListener("click", function () {
            displayProfile();
        });
    }
    catch (e) {
        //Do nothing
        //console.error(e);
    }
}

function horizontalDropdown(){
    document.getElementById("user-name-profile").addEventListener("click", function() {
        let dropdownMenu = document.querySelector(".dropdown-menu");
        if (dropdownMenu.style.display === "none") {
            dropdownMenu.style.display = "flex";
        } else {
            dropdownMenu.style.display = "none";
        }
    });
}

function attachReturnHomeEventListener() {
    try {
        document.getElementById("home").addEventListener("click", function (event) {
            displayHome("");
        });
    }
    catch (e) {
        //Do nothing
        //console.error(e);
    }
}

export {displayHome, displayHomeTopBar, attachReturnHomeEventListener, attachProfileEventListener, horizontalDropdown};