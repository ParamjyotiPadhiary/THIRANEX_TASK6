const productContainer = document.getElementById("popular-products");
const cartCount = document.getElementById("cart-count");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

updateCartCount();

async function loadProducts() {
    try {
        const response = await fetch("data/products.json");
        const products = await response.json();

        displayProducts(products.slice(0, 4));
    } catch (error) {
        console.error("Error loading products:", error);

        if (productContainer) {
            productContainer.innerHTML =
                "<p>Unable to load products.</p>";
        }
    }
}

function displayProducts(products) {

    if (!productContainer) return;

    productContainer.innerHTML = "";

    products.forEach(product => {

        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>${product.category}</p>

                <div class="price">₹${product.price.toLocaleString()}</div>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

            </div>
        `;

        productContainer.appendChild(card);
    });
}

async function addToCart(id) {

    const response = await fetch("data/products.json");
    const products = await response.json();

    const product = products.find(item => item.id === id);

    if (!product) return;

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    alert(`${product.name} added to cart!`);
}

function updateCartCount() {

    if (cartCount) {
        cartCount.textContent = cart.length;
    }
}

loadProducts();