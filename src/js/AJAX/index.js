console.log("index.js loaded");

function displaySearchResults(data) {
    let container = document.getElementById("content");
    container.innerHTML = "";
    let mainDiv = document.createElement("div");
    mainDiv.classList.add("d-flex", "flex-row", "flex-wrap", "mx-5", "gap-5");
    let count = 0;
    data.forEach(function(element) {
        count++;
        let card = document.createElement("div");
        card.classList.add("card", "w-25");
        card.innerHTML = `
        <div class="card mb-3">
            <div class="row g-0">
                <div class="col-md-4">
                    <img src="src/img/Medecin_test.jpeg" alt="doctor" class="img-fluid rounded-start" width="300" height="300">
                </div>
                <div class="col-md-8">
                    <div class="card-body">
                        <h5 class="card-title">${element.m_surname} ${element.m_name}</h5>
                        <h6 class="card-subtitle mb-2 text-body-secondary">${element.m_specialty}</h6>
                        <p class="card-text">Code Postal: ${element.m_postal}</p>
                        <!-- Affiche le nombre de disponibilités -->
                        <p class="card-text">Disponibilités: ${element.m_availabilities}</p>
                        <button type="submit" class="btn btn-danger">Prendre rendez-vous</button>
                    </div>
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

function performSearch(event){
    event.preventDefault();
    let type = document.getElementById("nom").value;
    let postal = document.getElementById("postal").value;
    if(postal === ""){
        if(type === "") {
            alert("Veuillez remplir au moins un champ");
            return;
        }
        else{
            ajaxRequest('GET', "src/API/requests.php/api/search-type?type=" + type, function (data){
                displaySearchResults(data);
                displaySearchTopBar();
            })
        }
    }
    else if(type === "") {
        ajaxRequest('GET', "src/API/requests.php/api/search-postal?postal=" + postal, function (data){
            displaySearchResults(data);
            displaySearchTopBar();
        });
    }
    else{
        ajaxRequest('GET', "src/API/requests.php/api/search?type=" + type + "&postal=" + postal, function(data){
            displaySearchResults(data);
            displaySearchTopBar();
        });
    }
}

function attachSearchEventListener() {
    document.getElementById("recherche").addEventListener("click", function(event) {
        performSearch(event);
    });
}



attachSearchEventListener();