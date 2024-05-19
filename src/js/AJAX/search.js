import {attachReturnHomeEventListener, attachProfileEventListener, horizontalDropdown} from "./home.js";
import {attachRDVEventListener} from "./take-rdv.js";
console.log("search.js loaded");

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
    attachReturnHomeEventListener();
    attachProfileEventListener();
    horizontalDropdown();
}

function removeSearchTopBar(){
    let topbar = document.getElementById("topbar");
    topbar.innerHTML = "";
    topbar.innerHTML = `
    <div id="topInfo">
                <a id="home">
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

export {removeSearchTopBar, attachSearchEventListener, displaySearchTopBar};