console.log("utils.js loaded");

function ajaxRequest(type, url, data, callback){
    var xhr = new XMLHttpRequest();
    xhr.open(type, url, true);
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.onload = function() {
        switch (xhr.status) {
            case 200:
                callback(JSON.parse(xhr.responseText));
                break;
            case 404:
                alert("404");
                break;
            case 403:
                alert("403");
                break;
            case 500:
                console.log("server error");
                break;
        }
    };
    xhr.send(data);
}