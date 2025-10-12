document.addEventListener('DOMContentLoaded', () => {
    const cartItemsContainer = document.getElementById('cart-items-container');
    const emptyCartMessage = document.getElementById('empty-cart-message');
    const subtotalDisplay = document.getElementById('cart-subtotal');
    const totalDisplay = document.getElementById('cart-total');
    const deliveryFee = 40.00; 

    // Function to get cart data
    const getCart = () => JSON.parse(localStorage.getItem('medFinderCart')) || [];
    
    // Function to save cart data
    const saveCart = (cart) => localStorage.setItem('medFinderCart', JSON.stringify(cart));

    // Function to calculate and update totals
    const updateTotals = (cart) => {
        let subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        let total = subtotal + deliveryFee;

        subtotalDisplay.textContent = `₹${subtotal.toFixed(2)}`;
        totalDisplay.textContent = `₹${total.toFixed(2)}`;
        
        // Hide/Show empty message
        if (cart.length === 0) {
            cartItemsContainer.style.display = 'none';
            emptyCartMessage.style.display = 'block';
            totalDisplay.textContent = `₹0.00`; // Total 0 when empty
            subtotalDisplay.textContent = `₹0.00`;
            document.getElementById('checkout-btn').disabled = true;
        } else {
            cartItemsContainer.style.display = 'block';
            emptyCartMessage.style.display = 'none';
            document.getElementById('checkout-btn').disabled = false;
        }
    };
    
    // Function to render cart items on the page
    const renderCart = () => {
        const cart = getCart();
        cartItemsContainer.innerHTML = ''; // Clear previous items

        cart.forEach(item => {
            const card = document.createElement('div');
            card.className = 'card mb-3 p-3';
            card.innerHTML = `
                <div class="row align-items-center">
                    <div class="col-md-2 col-4">
                        <img src="${item.image}" class="img-fluid rounded-start" alt="${item.name}">
                    </div>
                    <div class="col-md-5 col-8">
                        <h5 class="card-title">${item.name}</h5>
                        <p class="text-muted small mb-0">Price: ₹${item.price.toFixed(2)}</p>
                    </div>
                    <div class="col-md-3 col-6 d-flex align-items-center mt-2 mt-md-0">
                        <button class="btn btn-sm btn-outline-secondary quantity-btn" data-id="${item.id}" data-action="decrease">-</button>
                        <span class="mx-2" id="qty-${item.id}">${item.quantity}</span>
                        <button class="btn btn-sm btn-outline-secondary quantity-btn" data-id="${item.id}" data-action="increase">+</button>
                    </div>
                    <div class="col-md-2 col-6 text-end mt-2 mt-md-0">
                        <h5 class="fw-bold mb-1">₹${(item.price * item.quantity).toFixed(2)}</h5>
                        <button class="btn btn-sm btn-danger remove-btn" data-id="${item.id}">Remove</button>
                    </div>
                </div>
            `;
            cartItemsContainer.appendChild(card);
        });
        
        updateTotals(cart);
    };
    
    // Event listener for quantity change and remove button
    cartItemsContainer.addEventListener('click', (e) => {
        const cart = getCart();
        const itemId = e.target.dataset.id;
        
        // 1. Handle Quantity Buttons
        if (e.target.classList.contains('quantity-btn')) {
            const action = e.target.dataset.action;
            const itemIndex = cart.findIndex(item => item.id === itemId);

            if (itemIndex > -1) {
                if (action === 'increase') {
                    cart[itemIndex].quantity += 1;
                } else if (action === 'decrease' && cart[itemIndex].quantity > 1) {
                    cart[itemIndex].quantity -= 1;
                }
                saveCart(cart);
                renderCart();
            }
        }
        
        // 2. Handle Remove Button
        if (e.target.classList.contains('remove-btn')) {
            const updatedCart = cart.filter(item => item.id !== itemId);
            saveCart(updatedCart);
            renderCart();
        }
    });

    // Initial render
    renderCart();
});