import {TokenDecode} from "./lib.js";

function ButtonShowRdvPraticient() {
    try {
        document.getElementById("praticien-calendar").addEventListener("click", function () {
            let user = TokenDecode(sessionStorage.getItem("token"));
            ajaxRequest('GET', "src/API/requests.php/api/rdv-praticient?id=" + user.id, function (data) {
                DisplayRDVPraticient(data);
                console.log(data);
            });
        });
    }
    catch (e) {
        //Do nothing
        //console.error(e);
    }
}

function DisplayRDVPraticient(rdv){
    let count = rdv.length;
    let content = document.getElementById("content");
    content.innerHTML = "";
    content.innerHTML = '<div class="h-100"> <div class="d-flex flex-row flex-wrap my-5 mx-5 gap-5 justify-content-center text-center">';
    if(count === 0){
        content.innerHTML += '<div class="card rounded-4 mx-2 pointer">' +
            '<div class="card-header bg-danger">' +
            '<div class="d-flex flex-row justify-content-between text-white">' +
            '<p>  </p>' +
            '</div>' + '</div>' +
            '<div class="card-body">' +
            '<h5 class="card-title"> Vous n\'avez pas de rendez-vous de planifié </h5>' +
            '</div>' + '</div>';
    }
    else {
        for (let i = 0; i < count; i++) {
            console.log(rdv[i]);
            if (rdv[i].p_mail !== null) {
                content.innerHTML += '<div class="card rounded-4 mx-2 pointer">' +
                    '<div class="card-header bg-danger">' +
                    '<div class="d-flex flex-row justify-content-between text-white">' +
                    '<p>' + rdv[i].rdv_date + '</p>' +
                    '<p>' + rdv[i].rdv_time + '</p>' +
                    '</div>' + '</div>' +
                    '<div class="card-body">' +
                    '<h5 class="card-title">' + rdv[i].patient + '</h5>' +
                    '<a href="mailto:' + rdv[i].p_mail + '" class="card-subtitle mb-2 text-body-secondary">' + rdv[i].p_mail + '</a>' +
                    '<br>' +
                    '<a href="tel:0' + rdv[i].p_phone + '" class="card-subtitle mb-2 text-body-secondary">' + '0' + rdv[i].p_phone + '</a>' +
                    '</div>' + '</div>';
            } else {
                content.innerHTML += '<div class="card rounded-4 mx-2 pointer">' +
                    '<div class="card-header bg-danger">' +
                    '<div class="d-flex flex-row justify-content-between text-white">' +
                    '<p>' + rdv[i].rdv_date + '</p>' +
                    '<p>' + rdv[i].rdv_time + '</p>' +
                    '</div>' + '</div>' +
                    '<div class="card-body">' +
                    '<h5 class="card-title">Vous n\'avez pas de' + '<br>' + 'patient pour ce créneau</h5>' +
                    '</div>' + '</div>';
            }
        }
    }
    content.innerHTML += '<div id="addRDV" class="d-flex flex-row flex-wrap my-5 mx-5 gap-5 justify-content-center text-center" >';
    ShowAddRDV();
}

function ShowAddRDV() {
    ajaxRequest('GET', "src/API/requests.php/api/rdv-praticient/getAllLieux", function (data) {
        DisplayAddRDV(data);
    });
}

function DisplayAddRDV(lieux) {
    let user = TokenDecode(sessionStorage.getItem("token"));
    let medID = user.id;
    let addRDV = document.getElementById("addRDV");
    addRDV.innerHTML = '';

    let options ='';
    lieux.forEach(function (row) {
        console.log(row);
        let adress = row["l_adress"];
        let postal = row["l_postal"];
        let city = row["l_city"];
        let lieu = adress + ', ' + postal + ', ' + city;
        options += "<option value='" + lieu + "'>" + adress + ", " + postal + ", " + city + "</option>";
    });
    console.log(options);
    addRDV.innerHTML += '<form>' +
        "<input type='hidden' name='medID' value='" + medID + "'>" +
        "<input class='form-control' type='date' name='date'>" +
        "<input class='form-control' type='time' name='time'>" +
        "<select class='form-select' name='lieu' id='lieu'>" +
        "<option value=''>Choisissez un lieu</option>" +
        options +
        "</select>" +
        "<br><br>" +
        "<button type='submit' name='createRDV' class='btn btn-danger' id='addRDVbutton'>Créer un rendez-vous</button>" +
        "</form>";
    document.getElementById("addRDVbutton").addEventListener("click", function (event) {
        event.preventDefault();
        let medID = document.querySelector("input[name='medID']").value;
        let date = document.querySelector("input[name='date']").value;
        let time = document.querySelector("input[name='time']").value;
        let lieu = document.querySelector("select[name='lieu']").value;
        let data = 'medID=' + medID + '&date=' + date + '&time=' + time + '&lieu=' + lieu;
        ajaxRequest('POST', "src/API/requests.php/api/create-rdv", function (data) {
            console.log(data);
            ButtonShowRdvPraticient();
        }, data);
        ajaxRequest('GET', "src/API/requests.php/api/rdv-praticient?id=" + user.id, function (data) {
            DisplayRDVPraticient(data);
            console.log(data);
        });
    });
}

export {ButtonShowRdvPraticient};