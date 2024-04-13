console.log("lib.js loaded");

function TokenDecode(token){
    let decodedToken = atob(token);
    decodedToken = decodedToken.split(":");
    return {
        type: decodedToken[0],
        id: decodedToken[1],
        name: decodedToken[2],
        surname: decodedToken[3],
        mail: decodedToken[4]

    };
}

export {TokenDecode};