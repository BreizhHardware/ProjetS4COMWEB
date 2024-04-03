console.log("index.js loaded");

//Search
type = document.getElementById("nom").value;
postal = document.getElementById("postal").value;
document.getElementById("button-addon2").addEventListener("click", function() {
    ajaxRequest('GET',"src/API/requests.php/api/search?type=" + type + "&postal=" + postal, displaySearchResults);
});

function displaySearchResults(data) {
    container = document.getElementById("content");
    container.innerHTML = "";
    // Create a div for the result with the following classes d-flex flex-row flex-wrap mx-5 gap-5
    mainDiv = document.createElement("div");
    mainDiv.classList.add("d-flex", "flex-row", "flex-wrap", "mx-5", "gap-5");
    // for each data of the json, create a card and append it to the mainDiv and count the number of results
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
                        <h5 class="card-title">${element.name}</h5>
                        <h6 class="card-subtitle mb-2 text-body-secondary">${element.type}</h6>
                        <p class="card-text">Disponibilité: ${element.disponibility}</p>
                        <button type="submit" class="btn btn-danger">Prendre rendez-vous</button>
                    </div>
                </div>
            </div>`;
        mainDiv.appendChild(card);
    });
    if(count === 0) {
        mainDiv.innerHTML = "<h1>Aucun résultats</h1>";
    }
    else {
        mainDiv.innerHTML = "<h1>" + count + " résultats</h1>";
        container.appendChild(mainDiv);
    }
}