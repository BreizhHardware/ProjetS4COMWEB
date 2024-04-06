console.log("utils.js loaded");


function ajaxRequest(type, url, callback, data = null){
    let xhr = new XMLHttpRequest();
    if (type == 'GET' && data != null)
        url += '?' + data;
    xhr.open(type, url, true);
    xhr.setRequestHeader('Content-Type', 'application/json');
    xhr.onload = function() {
        switch (xhr.status) {
            case 200:
            case 201:
                /*
                console.log(xhr.responseText);
                console.log(JSON.parse(xhr.responseText));
                 */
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
            default:
                httpErrors(xhr.status);
        }
    };
    xhr.send(data);
}

function httpErrors(errorCode)
{
    let messages = {
        400: 'Requête incorrecte',
        401: 'Authentifiez vous',
        403: 'Accès refusé',
        404: 'Page non trouvée',
        500: 'Erreur interne du serveur',
        503: 'Service indisponible'
    };

    // Display error.
    if (errorCode in messages)
    {
        $('#errors').html('<strong>' + messages[errorCode] + '</strong>');
        $('#errors').show();
        setTimeout(() =>
        {
            $('#errors').hide();
        }, 5000);
    }
}
