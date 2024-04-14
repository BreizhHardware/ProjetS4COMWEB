import {attachSearchEventListener} from "./search.js";
import {attachLoginUserDisplayEventListener, attachLoginPraticienDisplayEventListener, disconnect, displayHome, displayHomeTopBar} from "./login.js";
console.log("index.js loaded");


//Felix Part

document.addEventListener("DOMContentLoaded", function() {
    if(sessionStorage.getItem("token") !== null) {
        displayHomeTopBar();
    }
});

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

function attachDisconnectEventListener() {
    try {
        document.getElementById("user-name-disconect").addEventListener("click", function (event) {
            disconnect();
        });
    } catch (e) {
        //Do nothing
    }
}


//Yanis Part

function DisplayRDVPraticient(rdv){
    let count = rdv.length;
    $('#content').empty();
    $('#content').html('<div class="h-100"> <div class="d-flex flex-row flex-wrap my-5 mx-5 gap-5 justify-content-center text-center">');
    if(count === 0){
        $('#content').append('<h1>Vous n\'avez pas de rendez-vous</h1>');
    }
    else {
        for (let i = 0; i < count; i++){
            if (rdv[i].p_mail !== "null")
                $('#content').append('' +
                    '<div class="card rounded-4 mx-2 pointer">' +
                    '<div class="card-header bg-danger">' +
                    '<div class="d-flex flex-row justify-content-between text-white">' +
                    '<p>' + rdv[i].rdv_date + '</p>' +
                    '<p>' + rdv[i].rdv_time + '</p>' +
                    '</div>' + '</div>' +
                    '<div class="card-body">' +
                    '<h5 class="card-title">' + rdv[i].patient + '</h5>' +
                    '<a href="mailto:' + rdv[i].p_mail + '" class="card-subtitle mb-2 text-body-secondary">' + rdv[i].email + '</a>' +
                    '<br>' +
                    '<a href="tel:0' + rdv[i].p_phone + '" class="card-subtitle mb-2 text-body-secondary">' + '0' + rdv[i].phone + '</a>' +
                    '</div>' + '</div>');
            else{
                $('#content').append('' +
                    '<div class="card rounded-4 mx-2 pointer">' +
                    '<div class="card-header bg-danger">' +
                    '<div class="d-flex flex-row justify-content-between text-white">' +
                    '<p>' + rdv[i].rdv_date + '</p>' +
                    '<p>' + rdv[i].rdv_time + '</p>' +
                    '</div>' + '</div>' +
                    '<div class="card-body">' +
                    '<h5 class="card-title">Vous n\'avez pas de' + '<br>' + 'patient pour ce créneau</h5>' +
                    '</div>' + '</div>');
            }

        }
    }
}

function ButtonShowRdvPraticient() {
    try {
        document.getElementById("CalendarPraticient").addEventListener("click", function () {
            ajaxRequest('GET', "src/API/requests.php/api/rdv-praticient?id=" + 1, function (data) {
                DisplayRDVPraticient(data);
            });
        });
    }
    catch (e) {
        //Do nothing
        //console.error(e);
    }
}



//End Call

ButtonShowRdvPraticient();
attachSearchEventListener();
attachLoginUserDisplayEventListener();
attachLoginPraticienDisplayEventListener();
attachReturnHomeEventListener();
attachDisconnectEventListener();