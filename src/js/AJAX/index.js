import {attachSearchEventListener} from "./search.js";
import {attachLoginUserDisplayEventListener, attachLoginPraticienDisplayEventListener, attachDisconnectEventListener} from "./login.js";
//import {TokenDecode} from "./lib.js";
import {displayHome, displayHomeTopBar, attachReturnHomeEventListener} from "./home.js";
import {ButtonShowRdvPraticient} from "./rdv-praticien.js";
import {ButtonShowRdvPatient} from "./rdv-patient.js";

console.log("index.js loaded");

//Felix Part

document.addEventListener("DOMContentLoaded", function() {
    if(sessionStorage.getItem("token") !== null) {
        displayHomeTopBar();
    }
});

//Yanis Part

document.addEventListener("DOMContentLoaded", function() {
    ButtonShowRdvPraticient();
});

document.addEventListener("DOMContentLoaded", function() {
    ButtonShowRdvPatient();
});

//End Call

ButtonShowRdvPraticient();
attachSearchEventListener();
attachLoginUserDisplayEventListener();
attachLoginPraticienDisplayEventListener();
attachReturnHomeEventListener();
attachDisconnectEventListener();