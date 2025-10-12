document.addEventListener('DOMContentLoaded', () => {
    // Logout button ko select karna
    const logoutButton = document.getElementById('logout-btn');
    
    // User ki info ko browser ki local storage se nikalna
    const userInfo = localStorage.getItem('userInfo');

    if (userInfo) {
        // Agar user logged in hai
        const { name, email } = JSON.parse(userInfo);

        // Welcome message mein user ka naam dikhana
        document.getElementById('welcome-heading').textContent = `Welcome, ${name}!`;

        // Profile section mein details bharna
        document.getElementById('user-name').textContent = name;
        document.getElementById('user-email').textContent = email;

    } else {
        // Agar user logged in nahi hai, to use login page par wapas bhej do
        window.location.href = 'login.html';
    }

    // Logout button par click event lagana
    logoutButton.addEventListener('click', () => {
        // Local storage se user ki info hata do
        localStorage.removeItem('userInfo');
        alert('You have been logged out.');
        // User ko homepage par bhej do
        window.location.href = 'index.html';
    });
});