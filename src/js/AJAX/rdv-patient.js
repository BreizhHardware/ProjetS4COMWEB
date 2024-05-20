import {TokenDecode} from "./lib.js";
import {displayCalendar} from "./take-rdv.js";
import {displaySearchTopBar, attachSearchEventListener} from "./search.js";
import {attachReturnHomeEventListener, attachProfileEventListener, horizontalDropdown} from "./home.js";

function ButtonShowRdvPatient() {
    try {
        document.getElementById("user-calendar").addEventListener("click", DisplayRDVPatientPage);
    }
    catch (e) {
        //Do nothing
        //console.error(e);
    }
}

function DisplayRDVPatientPage(){
    let content = document.getElementById("content");
    content.innerHTML = "";
    let h100 = document.createElement("div");
    h100.classList.add("h-100");
    let row = document.createElement("div");
    row.classList.add("row");
    let column = document.createElement("div");
    column.classList.add("col-3", "border-end", "border-dark", "border-3", "h-100", "mt-2", "text-center", "d-flex", "flex-column", "justify-content-center");
    let column2 =document.createElement("div");
    column2.classList.add("d-flex", "flex-column");
    let next_rdv = document.createElement("div");
    next_rdv.classList.add("border-bottom", "pb-3", "border-dark", "border-3", "align-self-center");



    let nextRDV;
    let past_rdv = document.createElement("div");
    let the_rdv = document.createElement("div");
    let searchbar = document.createElement("div")
    let user = TokenDecode(sessionStorage.getItem("token"));
    ajaxRequest('GET', "src/API/requests.php/api/next-rdv-patient?id=" + user.id, function (data) {
        nextRDV = data
        DisplayNextRDVPatient(next_rdv, data);

        past_rdv.classList.add("mt-3", "align-self-center", "d-flex", "flex-column", "gap-2");
        ajaxRequest('GET', "src/API/requests.php/api/past-rdv-patient?id=" + user.id, function (data) {
            DisplayPastRDVPatient(past_rdv, data);

            the_rdv.classList.add("col", "border-end", "border-dark", "border-3", "h-100", "mt-2", "text-center", "d-flex", "flex-column", "justify-content-center");

            DisplayRDV(the_rdv, nextRDV);

            searchbar.classList.add("col", "h-100");
            searchbar.innerHTML = `
                                <form class="input-group p-5" onsubmit="performSearch(event)" method="post">
                                <input type="text" aria-label="First name" class="form-control" id="nom" name="nom" placeholder="Nom, spécialité">
                                <input type="text" aria-label="Last name" class="form-control" id="postal" name="postal" placeholder="Où ?">
                                <button class="btn btn-danger" type="submit" id="recherche">Rechercher</button>
                                </form>`;

            attachSearchEventListener();
            attachReturnHomeEventListener();
            attachProfileEventListener();
            horizontalDropdown();
        });
    });

    column2.append(next_rdv)
    column2.append(past_rdv)
    column.append(column2)
    row.append(column)
    row.append(the_rdv)
    row.append(searchbar)
    h100.appendChild(row);
    content.appendChild(h100);
}

function DisplayNextRDVPatient(next_rdv, rdv){
    next_rdv.innerHTML = "<h5 class=\"text-center\">Vos rendez-vous à venir</h5>";
    if(rdv === null || rdv.length === 0){
        next_rdv.innerHTML += "<div class='card rounded-4 mx-2'> " +
            "<div class='card-header bg-danger'>" +
            "<div class='d-flex flex-row justify-content-between text-white'>" +
            "<p>  </p>" +
            "</div> </div> <div class='card-body'>" +
            "<h5 class='card-title'>Vous n'avez pas de rendez-vous à venir</h5>" +
            "</div> </div>";
    }
    else{
        for(let i = 0; i < rdv.length; i++) {
            next_rdv.innerHTML += "<div class='card rounded-4 mx-2'> " +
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
    next_rdv.innerHTML += "</div>"
}


function attachEventListener(i, id) {
    document.getElementById("retake-rdv-" + i + "-" + id).addEventListener("click", function () {
        let today = new Date();
        let date = today.getFullYear() + "-" + (today.getMonth() + 1).toString().padStart(2, "0") + "-" + today.getDate().toString().padStart(2, "0");
        ajaxRequest('GET', "src/API/requests.php/api/rdv-date?date=" + date + "&id=" + id, function (data) {
            displayCalendar(data);
        });
    });
}


function DisplayPastRDVPatient(past_rdv, rdv) {
    past_rdv.innerHTML = "<h5 class=\"text-center\">Vos rendez-vous passés</h5>";
    if(rdv.length === 0){
        past_rdv.innerHTML += "<p class=\"text-center\">Vous n'avez pas de rendez-vous passé</p>";
    }
    else{
        for(let i = 0; i < rdv.length; i++) {
            past_rdv.innerHTML += "<div class='card rounded-4 mx-2'> " +
                "<div class='card-header bg-danger'> " +
                "<div class='d-flex flex-row justify-content-between text-white'> " +
                "<p>" + rdv[i].rdv_date + "</p> " +
                "<p>" + rdv[i].rdv_time + "</p>" +
                "</div> </div> <div class='card-body'> " +
                "<h5 class='card-title'>" + rdv[i].medecin + "</h5>" +
                "<h6 class='card-subtitle mb-2 text-body-secondary'>" + rdv[i].med_spe + "</h6>" +
                "</div> <div class=\"card-footer\"> " +
                "<button id='retake-rdv-" + i + "-" + rdv[i].m_id + "'>Reprendre rendez-vous</button> " +
                "</div> </div>";
        }
        for(let i = 0; i < rdv.length; i++) {
            document.getElementById("retake-rdv-" + i + "-" + rdv[i].m_id).addEventListener("click", function () {
                attachEventListener(i, rdv[i].m_id);
            });
            }
        }
}


function attachEventListenerDeplacer(rdv){
    document.getElementById("deplacer_button").addEventListener("click", function () {
        let id = rdv[0].m_id;
        let rdv_id = rdv[0].rdv_id;
        let data = "id=" + rdv_id
        let today = new Date();
        let date = today.getFullYear() + "-" + (today.getMonth() + 1).toString().padStart(2, "0") + "-" + today.getDate().toString().padStart(2, "0");
        console.log(data);
        ajaxRequest('PUT', "src/API/requests.php/api/cancel-rdv-patient", function () {
            console.log("Rendez-vous annulé");
            ajaxRequest('GET', "src/API/requests.php/api/rdv-date?date=" + date + "&id=" + id, function (data) {
                displayCalendar(data);
            });
        }, data);

    });
}

function attachEventListenerAnnuler(rdv){
    document.getElementById("cancel_button").addEventListener("click", function () {
        let id = rdv[0].rdv_id;
        let data = "id=" + id
        console.log(data);
        ajaxRequest('PUT', "src/API/requests.php/api/cancel-rdv-patient", function (id) {
            console.log("Rendez-vous annulé");
            DisplayRDVPatientPage();
        },data);
    });

}

function DisplayRDV(the_rdv, rdv){
    if(rdv.length === 0){
        the_rdv.innerHTML = "<div class='card rounded-4 mx-2'> " +
            "<div class='card-header bg-danger'>" +
            "<div class='d-flex flex-row justify-content-between text-white'>" +
            "<p>  </p>" +
            "</div> </div> <div class='card-body'>" +
            "<h5 class='card-title'>Vous n'avez pas de rendez-vous à venir</h5>" +
            "</div> </div>";
    }
    else{
        the_rdv.innerHTML += "<div class=\"card rounded-4 mx-2\">" +
            "<div class=\"card-header bg-danger\">" +
            "<div class=\"d-flex flex-row justify-content-between text-white\">" +
            "<p>" + rdv[0].rdv_date + "</p>" +
            "<p>" + rdv[0].rdv_time + "</p>" +
            "</div>" +
            "</div>" +
            "<div class=\"card-body\">" +
            "<h5 class='card-title'>" + rdv[0].medecin + "</h5>" +
            "<h6 class='card-subtitle mb-2 text-body-secondary'>" + rdv[0].med_spe + "</h6>" +
            "<h6 id='deplacer_button' class=\"link-primary link-offset-2 link-underline-opacity-25 link-underline-opacity-100-hover\"> Déplacer le rendez-vous </h6>" +
            "<h6 id='cancel_button' class=\"link-danger link-offset-2 link-underline-opacity-25 link-underline-opacity-100-hover\"> Annuler le rendez-vous" +
            "</div>" +
            "</div>" +
            "<div class=\"card rounded-4 mx-2 mt-3\">" +
            "<div class=\"card-body\">" +
            "<h5 class=\"card-title\">Préparer la consulation</h5>" +
            "<h6 class=\"card-subtitle mb-2 text-body-secondary\">Pour gagner du temps et améliorer votre prise en charge.</h6>" +
            "<form action=\"src/php/db/scripts/uploadFile.php\" method=\"post\" enctype=\"multipart/form-data\">" +
            "<label for=\"file\">Sélectionner un fichier :</label>" +
            "<input type=\"hidden\" name=\"rdv_id\" value=" + rdv[0].rdv_id + ">" +
            "<input type=\"file\" class=\"form-control\" name=\"file\" id=\"file\" accept=\".pdf, .jpeg, .jpg, .png\" disabled>" +
            "<br><br>" +
            "<input type=\"submit\" class=\"btn border-black border-1 disabled\" name=\"submit\" value=\"Envoyer le fichier\">" +
            "<h6 class=\"card-subtitle text-danger\">Maintenance en cours.</h6>" +
            "</form>" +
            "</div>" +
            "</div>" +
            "<div class=\"card rounded-4 mx-2 mt-3\">" +
            "<div class=\"card-body\">" +
            "<h5 class=\"card-title\">Patient</h5>" +
            "<h6 class='card-subtitle mb-2 text-body-secondary'>" + rdv[0].patient + "</h6>" +
            "</div>" +
            "</div>" +
            "<div class=\"card rounded-4 mx-2 mt-3\">" +
            "<div class=\"card-body\">" +
            "<h5 class=\"card-title\">Lieu de la consulation</h5>" +
            "<h6 class='card-subtitle mb-2 text-body-secondary'>" + rdv[0].adresse + "<br>" +
            rdv[0].ville + "</br></h6>" +
            "</div>" +
            "</div>"
        attachEventListenerDeplacer(rdv);
        attachEventListenerAnnuler(rdv);
    }
}

export {ButtonShowRdvPatient};