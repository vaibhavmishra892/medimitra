document.addEventListener('DOMContentLoaded', () => {
    const userLoginForm = document.getElementById('user-login-form');
    const storeLoginForm = document.getElementById('store-login-form');
    const userRegisterForm = document.getElementById('user-register-form');
    const storeRegisterForm = document.getElementById('store-register-form');
    
    // User Login Logic (Unchanged)
    if (userLoginForm) {
        userLoginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('user-email-login').value;
            const password = document.getElementById('user-password-login').value;
            try {
                const res = await fetch('http://localhost:5000/api/users/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, password })
                });
                const data = await res.json();
                if (res.ok && data.token) {
                    localStorage.setItem('userInfo', JSON.stringify(data));
                    alert('Login successful!');
                    window.location.href = 'index.html';
                } else {
                    alert(data.message || 'Login failed.');
                }
            } catch (err) {
                alert('An error occurred.');
            }
        });
    }

    // Store Login Logic (Unchanged)
    if (storeLoginForm) {
        storeLoginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('store-email-login').value;
            const password = document.getElementById('store-password-login').value;
            try {
                const res = await fetch('http://localhost:5000/api/stores/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, password })
                });
                const data = await res.json();
                if (res.ok && data.token) {
                    localStorage.setItem('storeInfo', JSON.stringify(data));
                    alert('Pharmacy login successful!');
                    window.location.href = 'store-dashboard.html';
                } else {
                    alert(data.message || 'Login failed.');
                }
            } catch (err) {
                alert('An error occurred.');
            }
        });
    }

    // User Registration Logic (Unchanged)
    if (userRegisterForm) {
        userRegisterForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = document.getElementById('user-name-reg').value;
            const email = document.getElementById('user-email-reg').value;
            const password = document.getElementById('user-password-reg').value;
            try {
                const res = await fetch('http://localhost:5000/api/users/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, email, password })
                });
                const data = await res.json();
                if (res.ok && data.token) {
                    alert('Registration successful! Please login.');
                    window.location.reload();
                } else {
                    alert(data.message || 'Registration failed.');
                }
            } catch (err) {
                alert('An error occurred.');
            }
        });
    }

    // Store Registration Logic (FIXED: Sending only Address)
    if (storeRegisterForm) {
        storeRegisterForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const storeName = document.getElementById('storeName').value;
            const email = document.getElementById('store-email-reg').value;
            const password = document.getElementById('store-password-reg').value;
            const address = document.getElementById('address').value;
            
            const formData = { storeName, email, password, address };

            try {
                const res = await fetch('http://localhost:5000/api/stores/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });
                const data = await res.json();
                if (res.ok) {
                    alert('Pharmacy registered successfully! Please login.');
                    window.location.reload();
                } else {
                    alert(data.message || 'Registration failed.'); 
                }
            } catch (err) {
                console.error(err);
                alert('An error occurred during registration. Check if backend is running.');
            }
        });
    }
});