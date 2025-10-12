document.addEventListener('DOMContentLoaded', () => {
    const storeInfo = localStorage.getItem('storeInfo');
    if (!storeInfo) {
        window.location.href = 'auth.html';
        return;
    }

    const { storeName, token } = JSON.parse(storeInfo);
    document.getElementById('welcome-heading').textContent = `Welcome, ${storeName}!`;

    const inventoryList = document.getElementById('inventory-list');
    const addMedicineForm = document.getElementById('add-medicine-form');
    const logoutBtn = document.getElementById('logout-btn');

    // Function to fetch and display medicines (UPDATED)
    const fetchInventory = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/medicines/mystore', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const medicines = await res.json();
            
            inventoryList.innerHTML = '';
            
            if (medicines.length === 0) {
                 inventoryList.innerHTML = '<tr><td colspan="6" class="text-center text-muted">No medicines found in your inventory. Add some medicines using the form on the left!</td></tr>';
                 return;
            }

            medicines.forEach(med => {
                const row = document.createElement('tr');
                
                // ✅ Status badge generation
                const statusBadge = med.inStock 
                    ? `<span class="badge bg-success">In Stock</span>` 
                    : `<span class="badge bg-danger">Out of Stock</span>`;
                
                row.innerHTML = `
                    <td>${med.name}</td>
                    <td>${med.manufacturer}</td>
                    <td>₹${med.price.toFixed(2)}</td>
                    <td>${med.quantity}</td> 
                    <td>${statusBadge}</td>
                    <td>
                        <button class="btn btn-danger btn-sm delete-btn" data-id="${med._id}">Delete</button>
                    </td>
                `;
                inventoryList.appendChild(row);
            });
        } catch (error) {
            console.error('Failed to fetch inventory:', error);
            inventoryList.innerHTML = '<tr><td colspan="6" class="text-danger text-center">Failed to load inventory. Please check if the backend server is running.</td></tr>';
        }
    };

    // Add Medicine Form Logic (UPDATED: Handles Add/Update logic and data)
    addMedicineForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('med-name').value;
        const manufacturer = document.getElementById('med-manufacturer').value;
        const price = parseFloat(document.getElementById('med-price').value);
        const quantity = parseInt(document.getElementById('med-quantity').value); 
        
        const inStock = quantity > 0;

        try {
            const res = await fetch('http://localhost:5000/api/medicines', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ name, manufacturer, price, quantity, inStock })
            });
            if(res.ok){
                alert('Medicine added/updated successfully! Please delete old entries if quantity is 0.');
                addMedicineForm.reset();
                fetchInventory();
            } else {
                alert('Failed to add medicine.');
            }
        } catch (error) {
            console.error('Error adding medicine:', error);
        }
    });
    
    // Delete Button Logic (Unchanged)
    inventoryList.addEventListener('click', async (e) => {
        if (e.target.classList.contains('delete-btn')) {
            const medId = e.target.dataset.id;
            if (confirm('Are you sure you want to delete this medicine?')) {
                try {
                     const res = await fetch(`http://localhost:5000/api/medicines/${medId}`, {
                        method: 'DELETE',
                        headers: { 'Authorization': `Bearer ${token}` }
                    });
                    if(res.ok){
                        alert('Medicine deleted.');
                        fetchInventory();
                    } else {
                        alert('Failed to delete medicine.');
                    }
                } catch (error) {
                    console.error('Error deleting medicine:', error);
                }
            }
        }
    });

    // Logout Logic (Unchanged)
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('storeInfo');
        window.location.href = 'index.html';
    });

    fetchInventory();
});