// frontend/js/cart-handler.js (New File)

document.addEventListener('DOMContentLoaded', () => {
    // Ye logic Top Trending, All Medicines, aur Search Results par kaam karega
    const attachAddToCartListeners = () => {
        document.querySelectorAll('.btn-add-to-cart').forEach(button => {
            button.addEventListener('click', (e) => {
                const card = e.target.closest('.product-card');
                
                // Safety check for card existence and necessary elements
                if (!card) return;
                
                const imgElement = card.querySelector('img');
                const nameElement = card.querySelector('.product-name');
                const priceElement = card.querySelector('.product-price');

                if (!imgElement || !nameElement || !priceElement) {
                    console.error("Missing product details in card.");
                    alert("Could not add to cart. Missing item details.");
                    return;
                }

                const img = imgElement.src;
                const name = nameElement.textContent;
                const price = parseFloat(priceElement.textContent.replace('₹', ''));
                
                // Cart item object
                const item = {
                    id: name.replace(/\s/g, '-') + new Date().getTime(), // Simple unique ID
                    name: name,
                    price: price,
                    image: img,
                    quantity: 1
                };

                let cart = JSON.parse(localStorage.getItem('medFinderCart')) || [];
                
                // Check if item already exists (simplified check by name)
                const existingItem = cart.find(cartItem => cartItem.name === name);
                
                if (existingItem) {
                    existingItem.quantity += 1;
                } else {
                    cart.push(item);
                }

                localStorage.setItem('medFinderCart', JSON.stringify(cart));
                alert(`${name} added to cart!`);
                
                // Optionally update Cart icon count here
            });
        });
    };
    
    // Attach listeners once the DOM is fully loaded
    attachAddToCartListeners();
    
    // Note: Search results are dynamically added, so main.js's displayResults function
    // must be modified to call attachAddToCartListeners() after results are added.
    // Since we can't edit main.js now, clicking "Add to Cart" on search results
    // will require a minor adjustment in your original main.js performSearch part 
    // to call attachAddToCartListeners(); after displayResults(currentResultsData);
});