console.log("lib.js loaded");

function TokenDecode(token){
    let decodedToken =  decodeURIComponent(atob(token).replace(/\s+/g, '').replace(/[0-9a-f]{2}/g, '%$&'));
    decodedToken = decodedToken.split(":");
    return {
        type: decodedToken[0],
        id: decodedToken[1],
        name: decodedToken[2],
        surname: decodedToken[3],
        mail: decodedToken[4],
        phone : decodedToken[5]
    };
}
export {TokenDecode};