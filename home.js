document.getElementById('getLocation').addEventListener('click', function(){
    if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition(success, error);
    } else {
        alert("Geolocation is not supported by this browser.");
    }
});

function success(pos) {
    const cord = pos.coords;
    document.getElementById('latitude').innerText = 'Latitude: ' + cord.latitude.toFixed(4);
    document.getElementById('longitude').innerText = 'Longitude: ' + cord.longitude.toFixed(4);
}

function error() {
    alert("Unable to retrieve location. Please allow location access");
}