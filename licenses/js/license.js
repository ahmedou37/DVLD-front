function isLicenseExiste(){     
    return ( window.licenseID > 0 &&document.getElementById('license-info-person-name').textContent!=='????')
}

function isLicenseExpired(){
    const text = document.getElementById('license-info-expiration-date').textContent;
    const expDate = new Date(text);
    return expDate < Date.now();
}

function isLicenseActive(){     
    return (document.getElementById('is-active').textContent==='Yes')
}

function isLicenseDetained(){     
    return (document.getElementById("license-info-is-detained").textContent=='Yes')
}