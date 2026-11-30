
// Product Details

let products = [
    {
        id: 1,
        name: "Shoes",
        price: 1500,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 2,
        name: "Headphones",
        price: 2000,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 3,
        name: "Watch",
        price: 2500,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 4,
        name: "Handbag",
        price: 1800,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500"
    },
    {
        id: 5,
        name: "Sunglasses",
        price: 800,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    }
];

// Shopping Cart

let cart = [];

// Display Products

function displayProducts() {

    let productList = document.getElementById("productList");

    productList.innerHTML = "";

    products.forEach(function(product) {

        productList.innerHTML += `
            <div class="product-card">

                <img src="${product.image}" alt="${product.name}">

                <h3>${product.name}</h3>

                <p class="price">₹${product.price}</p>

                <button class="add-btn"
                    onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

            </div>
        `;

    });

}

// Add Product to Cart

function addToCart(id) {

    let product = products.find(function(item) {
        return item.id === id;
    });

    let cartItem = cart.find(function(item) {
        return item.id === id;
    });

    if (cartItem) {

        cartItem.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    displayCart();

}

// Display Cart

function displayCart() {

    let cartItems = document.getElementById("cartItems");

    let totalAmount = 0;
    let totalQuantity = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = '<p class="empty">Your cart is empty!</p>';

    }

    cart.forEach(function(item) {

        let subtotal = item.price * item.quantity;

        totalAmount += subtotal;
        totalQuantity += item.quantity;

        cartItems.innerHTML += `

            <div class="cart-item">

                <div class="cart-info">

                    <h3>${item.name}</h3>

                    <p>Price: ₹${item.price}</p>

                    <p>Subtotal: ₹${subtotal}</p>

                </div>

                <div class="quantity">

                    <button onclick="decreaseQuantity(${item.id})">-</button>

                    <span>${item.quantity}</span>

                    <button onclick="increaseQuantity(${item.id})">+</button>

                </div>

                <button class="remove-btn"
                    onclick="removeFromCart(${item.id})">
                    Remove
                </button>

            </div>

        `;

    });

    document.getElementById("totalAmount").innerText = totalAmount;

    document.getElementById("cartCount").innerText = totalQuantity;

}

// Increase Quantity

function increaseQuantity(id) {

    let item = cart.find(function(product) {
        return product.id === id;
    });

    if (item) {
        item.quantity++;
    }

    displayCart();

}

// Decrease Quantity

function decreaseQuantity(id) {

    let item = cart.find(function(product) {
        return product.id === id;
    });

    if (item) {

        item.quantity--;

        if (item.quantity === 0) {

            removeFromCart(id);
            return;

        }

    }

    displayCart();

}

// Remove Product

function removeFromCart(id) {

    cart = cart.filter(function(item) {
        return item.id !== id;
    });

    displayCart();

}

// Initial Display

displayProducts();
displayCart();