import {TokenDecode} from "./lib";

function ButtonShowRdvPatient() {
    try {
        document.getElementById("user-calendar").addEventListener("click", function () {

            let content = document.getElementById("content");
            content.innerHTML = "";
            content.innerHTML += '<div class="h-100"> <div class="row"> <div class="col-3 border-end border-dark border-3 h-100 mt-2 text-center d-flex flex-column justify-content-center"> <div class="d-flex flex-column"> <div id="next-rdv" class="border-bottom pb-3 border-dark border-3 align-self-center">';

            let nextRDV;

            let user = TokenDecode(sessionStorage.getItem("token"));
            ajaxRequest('GET', "src/API/requests.php/api/next-rdv-patient?id=" + user.id, function (data) {
                nextRDV = data;
                DisplayNextRDVPatient(data);
                console.log(data);
            });

            content.innerHTML += "</div> <div id='past-rdv' class=\'mt-3 align-self-center d-flex flex-column gap-2\'>";

            ajaxRequest('GET', "src/API/requests.php/api/past-rdv-patient?id=" + user.id, function (data) {
                DisplayPastRDVPatient(data);
                console.log(data);
            });

            content.innerHTML += "</div> </div> </div> <div class=\"col border-end border-dark border-3 h-100 mt-2 text-center d-flex flex-column justify-content-center\">";

            DisplayRDV(nextRDV);

        });
    }
    catch (e) {
        //Do nothing
        //console.error(e);
    }
}

function DisplayNextRDVPatient(rdv){
    let content = document.getElementById("next-rdv");
    content.innerHTML = "";
    content.innerHTML += "<h5 class=\"text-center\">Vos rendez-vous à venir</h5>";
    if(rdv.length === 0){
        content.innerHTML += "<p class=\"text-center\">Vous n'avez pas de rendez-vous à venir</p>";
    }
    else{
        for(let i = 0; i < rdv.length; i++) {
            content.innerHTML += "<div class='card rounded-4 mx-2'> " +
                "<div class='card-header bg-danger'> " +
                "<div class='d-flex flex-row justify-content-between text-white'> " +
                "<p>" + rdv[i].rdv_date + "</p> " +
                "<p>" + rdv[i].rdv_time + "</p>" +
                "</div> </div> <div class='card-body'> " +
                "<h5 class='card-title'>" + rdv[i].medecin + "</h5>" +
                "<h6 class='card-subtitle mb-2 text-body-secondary'>" + rdv[i].med_spe + "</h6>" +
                "</div> <div class=\"card-footer\"> <p>Preparer la consulation</p> </div> </div>";
        }
    }
}


function DisplayPastRDVPatient(rdv) {
    let content = document.getElementById("past-rdv");
    content.innerHTML = "";
    content.innerHTML += "<h5 class=\"text-center\">Vos rendez-vous passés</h5>";
    if(rdv.length === 0){
        content.innerHTML += "<p class=\"text-center\">Vous n'avez pas de rendez-vous passé</p>";
    }
    else{
        for(let i = 0; i < rdv.length; i++) {
            content.innerHTML += "<div class='card rounded-4 mx-2'> " +
                "<div class='card-header bg-danger'> " +
                "<div class='d-flex flex-row justify-content-between text-white'> " +
                "<p>" + rdv[i].rdv_date + "</p> " +
                "<p>" + rdv[i].rdv_time + "</p>" +
                "</div> </div> <div class='card-body'> " +
                "<h5 class='card-title'>" + rdv[i].medecin + "</h5>" +
                "<h6 class='card-subtitle mb-2 text-body-secondary'>" + rdv[i].med_spe + "</h6>" +
                "</div> <div class=\"card-footer\"> " +
                "<button id='retake-rdv" + i + "'>Preparer la consulation</button> " +
                "</div> </div>";

            document.getElementById("retake-rdv" + i).addEventListener("click", function () {
                console.log("Retake RDV");

            }
        }
    }
}


function DisplayRDV(rdv){}