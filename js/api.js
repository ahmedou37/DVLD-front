async function apiFetch(endpoint, options = {}) {

    // const token = localStorage.getItem("token");//changed to glabal variable

    const headers = {
        ...options.headers
    }//{undefined} become {} so we dodge expected error

    headers["Authorization"] = `Bearer ${AccessToken}`;
    

    let response = await fetch(
        `https://localhost:44359/api/${endpoint}`,
        {
            ...options,
            headers
        }
    );

    if (response.status === 401) {

        const isRefreshed = await refreshToken();
        console.log(isRefreshed)
        if (!isRefreshed)
            return;

        return await apiFetch(endpoint,options ={})  
    }
    
    if(response.status===429){
        alert("too many requests ! try later ")
        return;
    }
    return response;
}