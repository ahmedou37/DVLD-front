
var AccessToken =null;
async function refreshToken() {

    // const refreshToken = localStorage.getItem("refresh-token");//changing this into http only

    // if (!refreshToken){
    //     window.location.href ="login.html"
    //     return false;
    // }

    try {

        const response = await fetch(
            "https://localhost:44359/api/auth/refresh",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                'credentials':'include' 
            }
        );

        if(response.status===429){
            alert("too many requests try again later")
            return;
        }
        if (!response.ok) {
            window.location.href ="login.html";
            return false;
        }

        console.log(response)
        const data = await response.json();

        // localStorage.setItem("token", data.AccessToken);
        // localStorage.setItem("refresh-token", data.RefreshToken);

        AccessToken =data.AccessToken;
        saveTokenClaims(data.AccessToken)

        return true;

    } catch (error) {

        console.error("Refresh failed:", error);

        return false;
    }
}

function saveTokenClaims(token) {
    try {
        const payload = token.split('.')[1];

        const decodedPayload = atob(
            payload.replace(/-/g, '+').replace(/_/g, '/')
        );

        decoded= JSON.parse(decodedPayload);

        console.log(decoded)
        
        const userId = decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"];
        const role = decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];       
        const username = decoded["//schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"];       

        localStorage.setItem("user-id", userId);
        localStorage.setItem("user-role", role);
        localStorage.setItem("user-name", username);

    } catch (error) {
        console.error("Invalid token", error);
    }
}

async function checkAuth() {

    if (!document.referrer.includes('/login')) {
        return await refreshToken()
    }

    return true;
}

function isUserAdmin(){
    return localStorage.getItem("user-role")==='admin'
}