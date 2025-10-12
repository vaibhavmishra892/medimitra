document.addEventListener('DOMContentLoaded', () => {
    const storeRegisterForm = document.getElementById('store-register-form');

    // Store Registration Logic
    if (storeRegisterForm) {
        storeRegisterForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Form se saari values nikalna
            const storeName = document.getElementById('storeName').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const address = document.getElementById('address').value;
            const lat = parseFloat(document.getElementById('lat').value);
            const lng = parseFloat(document.getElementById('lng').value);

            // API ke liye data object taiyyar karna
            const formData = {
                storeName,
                email,
                password,
                address,
                coordinates: { lat, lng }
            };

            try {
                const res = await fetch('http://localhost:5000/api/stores/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });

                const data = await res.json();

                if (data.token) {
                    alert('Pharmacy registered successfully! Please login.');
                    // Abhi ke liye hum user ko homepage par bhej rahe hain
                    // Baad mein hum store login page banayenge
                    window.location.href = 'index.html'; 
                } else {
                    alert(data.message || 'Registration failed.');
                }
            } catch (err) {
                console.error(err);
                alert('An error occurred during registration.');
            }
        });
    }
});