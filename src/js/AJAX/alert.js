console.log("alert.js loaded");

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
    if(alert == null)
        return;
    alert.innerHTML = "";
}

export {displayAlert};