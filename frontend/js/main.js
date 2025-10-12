// frontend/js/main.js

// =========================================================================
// THEME SETTER LOGIC (Global Functions) - DEFINITION
// =========================================================================

// Theme Setter Logic
const themeIcon = document.getElementById('theme-icon');
const body = document.body;

// 1. Theme ko load karna
const loadTheme = () => {
    const savedTheme = localStorage.getItem('theme');
    const themeIcon = document.getElementById('theme-icon');
    const body = document.body;
    
    if (savedTheme === 'dark') {
        body.classList.add('dark-theme');
        if (themeIcon) {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        }
    } else {
        body.classList.remove('dark-theme');
        if (themeIcon) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
    }
};

// 2. Theme ko toggle/badalna
const toggleTheme = () => {
    const body = document.body;
    if (body.classList.contains('dark-theme')) {
        body.classList.remove('dark-theme');
        localStorage.setItem('theme', 'light');
    } else {
        body.classList.add('dark-theme');
        localStorage.setItem('theme', 'dark');
    }
    // Icon ko naye theme ke anusaar update karna
    loadTheme();
};


document.addEventListener('DOMContentLoaded', () => {
    // Navbar ke login/logout state ko handle karna
    const navActions = document.getElementById('nav-actions');
    const userInfo = localStorage.getItem('userInfo');

    if (userInfo) {
        const { name } = JSON.parse(userInfo);
        navActions.innerHTML = `
            <button id="theme-toggle" class="btn btn-sm me-3" style="background: none; border: none; color: var(--text-color);">
                <i class="fas fa-sun" id="theme-icon"></i>
            </button>
            <a href="cart.html" class="me-3"><i class="fas fa-shopping-cart"></i> Cart</a>
            <span class="navbar-text me-3">Welcome, ${name}</span>
            <button id="logout-btn" class="btn btn-outline-danger btn-sm">Logout</button>
        `;
        document.getElementById('logout-btn').addEventListener('click', () => {
            localStorage.removeItem('userInfo');
            window.location.reload();
        });
    } else {
        navActions.innerHTML = `
            <button id="theme-toggle" class="btn btn-sm me-3" style="background: none; border: none; color: var(--text-color);">
                <i class="fas fa-sun" id="theme-icon"></i>
            </button>
            <a href="cart.html" class="me-3"><i class="fas fa-shopping-cart"></i> Cart</a>
            <a href="auth.html"><i class="fas fa-user-circle"></i> Sign in</a>
        `;
    }

    // Theme Toggle Event Listener को DOMContentLoaded के अंदर initialize करें
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', toggleTheme);
    }
    
    // Load theme on DCL end for safety
    loadTheme();
});

// Zaroori HTML elements ko select karna
const medicineNameInput = document.getElementById('medicine-name');
const resultsSection = document.getElementById('results-section');
const resultsList = document.getElementById('results-list');
const resultsHeading = document.getElementById('results-heading');
const sortLowToHighBtn = document.getElementById('sort-low-to-high');
const sortHighToLowBtn = document.getElementById('sort-high-to-low');

let userLocation;
let currentResultsData = []; 

// Page load hote hi user ki location lena (Functionally bypassed for fixed location)
navigator.geolocation.getCurrentPosition(
    (position) => {
        userLocation = { lat: position.coords.latitude, lng: position.coords.longitude };
    },
    () => {
        // Fallback or warning
    }
);

// Search bar mein 'Enter' dabane par search karna
medicineNameInput.addEventListener('keyup', (event) => {
    if (event.key === 'Enter') {
        performSearch();
    }
});

async function performSearch() {
    const medicineName = medicineNameInput.value.trim();
    if (!medicineName) return;
    
    // FIX: Static Coordinates (Mathura area) use karein for reliability
    const fixedLat = 27.6045; 
    const fixedLng = 77.6473; 
    
    // Cache Buster to force new API request every time
    const cacheBuster = new Date().getTime();

    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth' });

    resultsHeading.textContent = `Showing results for "${medicineName}"`;
    resultsList.innerHTML = '<div class="loader"></div>';

    try {
        // API Calls with fixed coordinates and Cache Buster
        const [storesRes, medsRes] = await Promise.all([
            fetch(`http://localhost:5000/api/stores/nearby?lat=${fixedLat}&lng=${fixedLng}&radius=20&_=${cacheBuster}`),
            fetch(`http://localhost:5000/api/medicines/nearby?name=${medicineName}&lat=${fixedLat}&lng=${fixedLng}&_=${cacheBuster}`)
        ]);

        if (!storesRes.ok || !medsRes.ok) {
            throw new Error('Network response was not ok');
        }

        const allNearbyStores = await storesRes.json();
        const medicinesFound = await medsRes.json();
        
        // Final Matching Logic
        const medicineMap = new Map();
        medicinesFound.forEach(med => {
            medicineMap.set(med.store._id.toString(), { price: med.price, inStock: true }); 
        });
        
        currentResultsData = allNearbyStores.map(store => {
            const medData = medicineMap.get(store._id.toString()); 
            
            return {
                storeName: store.storeName,
                address: store.address,
                price: medData ? medData.price : Infinity, 
                inStock: !!medData, 
            };
        });

        displayResults(currentResultsData);

    } catch (error) {
        console.error(error);
        resultsList.innerHTML = '<p class="text-danger text-center">Failed to fetch results. Please check if the backend server is running and API Key is correct.</p>';
    }
}

function displayResults(results) {
    resultsList.innerHTML = '';
    
    // Pehle In Stock, phir Out of Stock
    const inStockResults = results.filter(item => item.inStock).sort((a, b) => a.price - b.price);
    const outOfStockResults = results.filter(item => !item.inStock).sort((a, b) => a.storeName.localeCompare(b.storeName));
    
    const finalResults = [...inStockResults, ...outOfStockResults];

    if (finalResults.length === 0) {
        resultsList.innerHTML = '<p class="text-center text-muted">No pharmacies found in your area.</p>';
        return;
    }
    
    finalResults.forEach(item => {
        const card = document.createElement('div');
        card.className = 'result-card';
        
        let priceHtml;
        if (item.inStock) {
            priceHtml = `<span class="price">₹${item.price.toFixed(2)}</span>`;
            card.style.borderLeft = '5px solid #28A745'; // Green border for In Stock
        } else {
            priceHtml = `<span class="stock-status text-danger">Out of Stock</span>`;
            card.style.opacity = '0.7'; // Gray out Out of Stock items
        }
        
        card.innerHTML = `<div class="store-info"><h5>${item.storeName}</h5><p>${item.address}</p></div><div class="price-info text-end">${priceHtml}</div>`;
        resultsList.appendChild(card);
    });
    
    // Call the external handler to attach listeners to dynamically added buttons
    if (typeof attachAddToCartListeners === 'function') {
        attachAddToCartListeners();
    }
}

// Sorting buttons ke liye event listeners
sortLowToHighBtn.addEventListener('click', () => {
    const sortableData = currentResultsData.filter(item => item.inStock);
    const outOfStock = currentResultsData.filter(item => !item.inStock);
    const sorted = [...sortableData].sort((a, b) => a.price - b.price);
    displayResults([...sorted, ...outOfStock]);
});

sortHighToLowBtn.addEventListener('click', () => {
    const sortableData = currentResultsData.filter(item => item.inStock);
    const outOfStock = currentResultsData.filter(item => !item.inStock);
    const sorted = [...sortableData].sort((a, b) => b.price - a.price);
    displayResults([...sorted, ...outOfStock]);
});

// =========================================================================
// THEME SETTER LOGIC (Global Functions) - IMPLEMENTATION
// =========================================================================

// Global scope, as requested by the user's previous solution format
// Note: Initial load is triggered by a script tag in index.html/medicines.html
// after main.js, for global access.