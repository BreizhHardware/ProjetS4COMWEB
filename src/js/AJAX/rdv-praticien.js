function DisplayRDV(rdv){
    let count = rdv.length;
    $('#content').empty();
    $('#content').html('<div class="h-100"> <div class="d-flex flex-row flex-wrap my-5 mx-5 gap-5 justify-content-center text-center">');
    if(count === 0){
        $('#content').append('<h1>Vous n\'avez pas de rendez-vous</h1>');
    }
    else {
        for (let i = 0; i < count; i++){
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