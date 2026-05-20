document.addEventListener('DOMContentLoaded', function () {
    const cartButton = document.getElementById('cartButton');
    const cartItemsContainer = document.getElementById('cartItems');
    const checkoutArea = document.getElementById('checkoutArea');
    const cartDataInput = document.getElementById('cartDataInput');

    let cart = [];

    try {
        const savedCart = localStorage.getItem('gamertech_cart');
        if (savedCart) {
            cart = JSON.parse(savedCart);
        }
    } catch (e) {
        cart = [];
    }

    function saveCart() {
        localStorage.setItem('gamertech_cart', JSON.stringify(cart));
        if (cartDataInput) {
            cartDataInput.value = JSON.stringify(cart);
        }
    }

    function updateCartCount() {
        const cartCount = document.getElementById('cartCount');
        if (cartCount) {
            cartCount.textContent = cart.length;
        }
    }

    function renderCart() {
        if (!cartItemsContainer) return; // Skip if on a page without a cart display (like index.html)

        if (!cart.length) {
            cartItemsContainer.innerHTML = '<p class="cart-empty" style="text-align: center; font-size: 1.2rem; padding: 20px;">Your cart is empty.</p>';
            if (checkoutArea) checkoutArea.style.display = 'none';
            return;
        }

        // We use the same class structure, but styling might be guided by cart.html inline styles
        cartItemsContainer.innerHTML = cart
            .map((item, index) => `
                <div class="cart-item-page">
                    <div class="cart-item-details">
                        ${item.image ? `<img src="${item.image}" alt="${item.name}" class="cart-item-img">` : ''}
                        <span class="cart-item-name">${item.name}</span>
                    </div>
                    <span class="cart-item-price">${item.price}</span>
                    <button class="remove-item-btn" data-index="${index}" title="Remove Item">&times;</button>
                </div>
            `)
            .join('');

        if (checkoutArea) checkoutArea.style.display = 'block';

        // Add event listeners for remove buttons
        document.querySelectorAll('.remove-item-btn').forEach(btn => {
            btn.addEventListener('click', function () {
                const index = this.getAttribute('data-index');
                cart.splice(index, 1);
                saveCart();
                updateCartCount();
                renderCart();
            });
        });
    }

    updateCartCount();
    renderCart();

    // Make sure initial state of cart is sent to input
    if (cartDataInput) {
        cartDataInput.value = JSON.stringify(cart);
    }

    if (cartButton) {
        cartButton.addEventListener('click', function () {
            // When user clicks the cart, navigate to cart.html instead of opening a panel
            window.location.href = 'cart.html';
        });
    }

    const addButtons = document.querySelectorAll('.add-to-cart-btn');
    addButtons.forEach(button => {
        button.addEventListener('click', function () {
            const card = this.closest('.product-card');
            const name = card.querySelector('h3').textContent;
            const price = card.querySelector('.price').textContent;
            const image = card.querySelector('img').src;

            cart.push({
                name: name,
                price: price,
                image: image
            });

            saveCart();
            updateCartCount();

            // Provide a quick visual feedback instead of opening the cart panel
            const originalText = this.textContent;
            this.textContent = 'Added ✔';
            this.style.backgroundColor = '#00ff88';
            this.style.color = '#121212';
            
            setTimeout(() => {
                this.textContent = originalText;
                this.style.backgroundColor = 'transparent';
                this.style.color = '#00ff88';
            }, 1000);
        });
    });
});
