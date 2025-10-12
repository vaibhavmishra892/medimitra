const storeListDiv = document.getElementById('store-list');
const mapContainer = document.getElementById('map-container');
let map;

// initMap function ko global banana zaroori hai
window.initMap = function() {
    storeListDiv.innerHTML = '<p class="p-3">Please allow location access to find nearby stores...</p>';
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition, showError);
    } else {
        alert("Geolocation is not supported by this browser.");
        showError();
    }
}

function showPosition(position) {
    const userLocation = { 
        lat: position.coords.latitude, 
        lng: position.coords.longitude 
    };
    
    map = new google.maps.Map(mapContainer, {
        center: userLocation,
        zoom: 13,
    });
    
    new google.maps.Marker({
        position: userLocation,
        map: map,
        title: 'You are here!',
        icon: {
            path: google.maps.SymbolPath.CIRCLE,
            scale: 8,
            fillColor: "#4285F4",
            fillOpacity: 1,
            strokeColor: "white",
            strokeWeight: 2,
        }
    });

    fetchNearbyStores(userLocation);
}

function showError() {
    const defaultLocation = { lat: 27.1751, lng: 78.0421 };
    map = new google.maps.Map(mapContainer, {
        center: defaultLocation,
        zoom: 12,
    });
    storeListDiv.innerHTML = '<p class="p-3 text-danger">Could not get your location. Please enable location permission in your browser settings.</p>';
}

async function fetchNearbyStores(location) {
    storeListDiv.innerHTML = '<div class="loader"></div>';
    try {
        // YAHAN PAR URL KO THEEK KIYA GAYA HAI
        const res = await fetch(`http://localhost:5000/api/stores/nearby?lat=${location.lat}&lng=${location.lng}&radius=20`);
        
        if (!res.ok) {
            throw new Error('Network response was not ok');
        }
        
        const stores = await res.json();
        
        storeListDiv.innerHTML = ''; 
        if (stores.length === 0) {
            storeListDiv.innerHTML = '<p class="p-3">No registered pharmacies found within 20km.</p>';
            return;
        }

        stores.forEach(store => {
            const card = document.createElement('div');
            card.className = 'store-card';
            card.innerHTML = `<h5>${store.storeName}</h5><p>${store.address}</p>`;
            storeListDiv.appendChild(card);

            new google.maps.Marker({
                position: { lat: store.location.coordinates[1], lng: store.location.coordinates[0] },
                map: map,
                title: store.storeName
            });
        });
    } catch (error) {
        console.error('Error fetching stores:', error);
        storeListDiv.innerHTML = `<p class="p-3 text-danger">Could not fetch stores. Is the backend server running correctly?</p>`;
    }
}