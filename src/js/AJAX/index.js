console.log("index.js loaded");

//Felix Part

function displaySearchResults(data) {
    let container = document.getElementById("content");
    container.innerHTML = "";
    let mainDiv = document.createElement("div");
    mainDiv.classList.add("d-flex", "flex-row", "flex-wrap", "mx-5", "gap-5", "justify-content-center");
    let count = 0;
    data.forEach(function(element) {
        count++;
        let card = document.createElement("div");
        card.classList.add("card", "w-25");
        card.innerHTML = `
            <div class="row g-0">
                <div class="col-md-4">
                    <img src="src/img/Medecin_test.jpeg" alt="doctor" class="img-fluid rounded-start" width="300" height="300">
                </div>
                <div class="col-md-8">
                    <div class="card-body">
                        <h5 class="card-title">${element.m_surname} ${element.m_name}</h5>
                        <h6 class="card-subtitle mb-2 text-body-secondary">${element.m_specialty}</h6>
                        <p class="card-text">Code Postal: ${element.m_postal}</p>
                        <button type="submit" class="btn btn-danger" id="m-id-${element.m_id}">Prendre rendez-vous</button>
                    </div>
                </div>`;
        mainDiv.appendChild(card);
    });
    container.appendChild(mainDiv);
    if(count === 0) {
        mainDiv.innerHTML = "<h1>Aucun résultats</h1>";
    }
    else {
        let resultText = document.createElement("h1");
        resultText.textContent = count + " résultats";
        container.insertBefore(resultText, mainDiv);
        attachRDVEventListener();
    }
}

function displaySearchTopBar(){
    let topbar = document.getElementById("topbar");
    let searchbar = document.getElementById("searchbar");

    let form = topbar.querySelector("form");
    if (form) {
        topbar.removeChild(form);
    }

    searchbar.innerHTML = `
        <form class="input-group p-5" onsubmit="performSearch(event)" method="post">
            <input type="text" aria-label="First name" class="form-control" id="nom" name="nom" placeholder="Nom, spécialité">
            <input type="text" aria-label="Last name" class="form-control" id="postal" name="postal" placeholder="Où ?">
            <button class="btn btn-danger" type="submit" id="recherche">Rechercher</button>
        </form>`;

    attachSearchEventListener();
}

function removeSearchTopBar(){
    let topbar = document.getElementById("topbar");
    topbar.innerHTML = "";
    topbar.innerHTML = `
    <div id="topInfo">
                <a href="index.php">
                    <p id="DoctISEN" class="top-0 position-fixed">
                        Doct'ISEN
                    </p>
                </a>
                <div class="d-flex position-fixed end-0 flex-row align-items-center gap-3 mt-2 top-0">
                    <?php
                        loginUI($pdo);
                    ?>
                </div>
            </div>
            <div id="searchbar"></div>`;
}

function displayRDVForDate(data) {
    let container = document.getElementById("rdv-list");
    container.innerHTML = "";
    let count = 0;
    data.forEach(function(element) {
        try{
            let card = document.createElement("div");
            card.classList.add("card");
            element.rdv_time = element.rdv_time.slice(0, 5);
            card.innerHTML = `
            <div class="card-body">
                <h5 class="card-title">${element.rdv_time}</h5>
                <p class="card-text">Adresse: ${element.l_adress} <br>
                Ville: ${element.l_city} ${element.l_postal}</p>
                <button type="submit" class="btn btn-danger" id="rdv-id-${element.rdv_id}">Prendre ce rendez-vous</button>
            </div>`;
            container.appendChild(card);
            count++;
        } catch (e) {
            //Do nothing
            //console.error(e);
        }
    });
    if(count === 0) {
        container.innerHTML = "<h1>Aucun rendez-vous</h1>";
    }
    else {
        let resultText = document.createElement("h1");
        resultText.textContent = count + " rendez-vous";
        container.insertBefore(resultText, container.firstChild);
        attachPrendreRDVEventListener();
    }
}

function displayCalendar(data) {
    let container = document.getElementById("content");
    container.innerHTML = "";
    let mainDiv = document.createElement("div");
    mainDiv.classList.add("row");

    // Colonne de gauche
    let leftCol = document.createElement("div");
    leftCol.classList.add("col", "h-100", "border-dark", "border-3", "justify-content-center", "text-center", "ms-3");
    let leftDiv = document.createElement("div");
    leftDiv.classList.add("d-flex", "flex-column", "justify-content-center", "gap-6");

    // Calendrier de sélection de date
    let form = document.createElement("form");
    form.classList.add("mt-3");
    form.id = "date-selection-form";
    let label = document.createElement("label");
    label.setAttribute("for", "date");
    label.textContent = "Choisissez une date :";
    form.appendChild(label);
    let input = document.createElement("input");
    input.setAttribute("type", "date");
    input.setAttribute("name", "start");
    input.setAttribute("id", "date");
    input.classList.add("mt-2", "form-control");
    form.appendChild(input);
    let submit = document.createElement("input");
    submit.setAttribute("type", "submit");
    submit.setAttribute("value", "Valider");
    submit.classList.add("mt-2", "btn", "btn-outline-danger");
    form.appendChild(submit);
    leftDiv.appendChild(form);

    // Carte du médecin
    let medecinCard = document.createElement("div");
    medecinCard.classList.add("card", "mx-auto", "d-flex", "flex-row");
    medecinCard.innerHTML = `
        <div class="row g-0">
            <div class="col-md-4">
                <img src="src/img/Medecin_test.jpeg" class="img-fluid rounded-start" alt="doctor" width="300" height="300">
            </div>
            <div class="col-md-8">
                <div class="card-body">
                    <h5 class="card-title">${data[0].m_surname} ${data[0].m_name}</h5>
                    <h6 class="card-subtitle mb-2 text-body-secondary">${data[0].m_specialty}</h6>
                </div>
            </div>
        </div>`;
    leftDiv.appendChild(medecinCard);

    leftCol.appendChild(leftDiv);
    mainDiv.appendChild(leftCol);

    // Colonne de droite
    let rightCol = document.createElement("div");
    rightCol.classList.add("col-8", "h-100", "border-start", "border-dark", "border-3", "me-3");

    // Liste des rendez-vous
    let rdvList = document.createElement("div");
    rdvList.classList.add("mt-3", "d-flex", "flex-column", "gap-3");
    rdvList.id = "rdv-list";
    rightCol.appendChild(rdvList);

    mainDiv.appendChild(rightCol);
    container.appendChild(mainDiv);
    displayRDVForDate(data);
    document.getElementById("date-selection-form").addEventListener("submit", function(event) {
        event.preventDefault();
        let date = document.getElementById("date").value;
        let id = data[0].m_id; // Assuming 'data' is accessible in this scope and contains the doctor's details
        ajaxRequest('GET', "src/API/requests.php/api/rdv-date?date=" + date + "&id=" + id, function (data) {
            displayRDVForDate(data);
        });
    });
}

function displayAlert(text) {
    let alert = document.getElementById("Alert");
    alert.innerHTML = "";
    alert.innerHTML = `
    <div class="alert alert-success" role="alert">
    ${text}
    </div>`;
    setTimeout(clearAlert, 5000);
}

function clearAlert() {
    let alert = document.getElementById("Alert");
    alert.innerHTML = "";
}

function displayHome() {
    removeSearchTopBar();
    let container = document.getElementById("content");
    container.innerHTML = "";
    container.innerHTML = `
    <div style="background-color: red; height: 50vh;">
                <div class="d-flex justify-content-center align-items-center" id="Alert"></div>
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
    displayAlert("Rendez-vous pris avec succès");
}

function performSearch(event) {
    event.preventDefault();
    let type = document.getElementById("nom").value;
    let postal = document.getElementById("postal").value;
    if (postal === "") {
        if (type === "") {
            alert("Veuillez remplir au moins un champ");
            return;
        } else {
            ajaxRequest('GET', "src/API/requests.php/api/search-type?type=" + type, function (data) {
                displaySearchResults(data);
                displaySearchTopBar();
            })
        }
    } else if (type === "") {
        ajaxRequest('GET', "src/API/requests.php/api/search-postal?postal=" + postal, function (data) {
            displaySearchResults(data);
            displaySearchTopBar();
        });
    } else {
        ajaxRequest('GET', "src/API/requests.php/api/search?type=" + type + "&postal=" + postal, function (data) {
            displaySearchResults(data);
            displaySearchTopBar();
        });
    }
}

function attachSearchEventListener() {
    try{
        document.getElementById("recherche").addEventListener("click", function (event) {
            performSearch(event);
        });
    }
    catch (e) {
        //Do nothing
        //console.error(e);
    }
}

function attachRDVEventListener() {
    let buttons = document.querySelectorAll("button[id^='m-id-']");
    buttons.forEach(function (button) {
        button.addEventListener("click", function (event) {
            let id = event.target.id.split("-")[2]
            let today = new Date();
            let date = today.getFullYear() + "-" + (today.getMonth() + 1).toString().padStart(2, "0") + "-" + today.getDate().toString().padStart(2, "0");
            ajaxRequest('GET', "src/API/requests.php/api/rdv-date?date=" + date + "&id=" + id, function (data) {
                displayCalendar(data);
            });
        });
    });
}

function attachPrendreRDVEventListener() {
    let buttons = document.querySelectorAll("button[id^='rdv-id-']");
    buttons.forEach(function (button) {
        button.addEventListener("click", function (event) {
            let RDVid = event.target.id.split("-")[2];
            data = "rdv_id=" + RDVid + "&patient_id=" + 1;
            ajaxRequest('PUT', "src/API/requests.php/api/rdv", function (returnData){
                if (returnData.success) {
                    displayHome();
                } else {
                    alert("Erreur lors de la prise de rendez-vous");
                }
            }, data);
        });
    });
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
            date = Date(rdv[i].rdv_date).toDateString();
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
        document.getElementById("PraticientCalendar").addEventListener("click", function () {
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

function DisplayRDVPatient(rdv){
    $rdvPatient = rdv[0];
    $lieux = rdv[1];

    let count = $rdvPatient.length;
    $('#content').empty();
    $('#content').html('<div class="h-100"> <div class="row"> <div class="col-3 border-end border-dark border-3 h-100 mt-2 text-center d-flex flex-column justify-content-center"> <div class="d-flex flex-column"> <div class="border-bottom pb-3 border-dark border-3 align-self-center"> <h5 class="text-center">Vos rendez-vous à venir</h5>');
    if(count === 0){
        $('#content').append('<h1>Bienvenue sur Doct\'ISEN, veuillez prendre un rendez-vous en allant à l\'acceuil et en recherchant un praticient!</h1>');
    }
    else {
        for (let i = 0; i < count; i++){
            if($rdvPatient !== "null")
                $('#content').append('' +
                    '<div class="card rounded-4 mx-2 pointer">' +
                    '<div class="card-header bg-danger">' +
                    '<div class="d-flex flex-row justify-content-between text-white">' +
                    '<p>' + $rdvPatient[i].rdv_date + '</p>' +
                    '<p>' + $rdvPatient[i].rdv_time + '</p>' +
                    '</div>' + '</div>' +
                    '<div class="card-body">' +
                    '<h5 class="card-title
        }
    }
}



//End Call

ButtonShowRdvPraticient();
attachSearchEventListener();