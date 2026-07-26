const productsContainer = document.getElementById("products-container");
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("category");
const cartCount = document.getElementById("cart-count");

let products = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

updateCartCount();

async function loadProducts() {
    try {
        const response = await fetch("data/products.json");
        products = await response.json();
        displayProducts(products);
    } catch (error) {
        console.error("Error:", error);
    }
}

function displayProducts(productList) {
    if (!productsContainer) return;

    productsContainer.innerHTML = "";

    if (productList.length === 0) {
        productsContainer.innerHTML = "<h2>No Products Found</h2>";
        return;
    }

    productList.forEach(product => {
        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <div class="product-info">
                <h3>${product.name}</h3>

                <p>${product.category}</p>

                <p class="price">
                    ₹${product.price.toLocaleString()}
                </p>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;

        productsContainer.appendChild(card);
    });
}

function addToCart(id) {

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

if (searchInput) {

    searchInput.addEventListener("input", () => {

        const keyword = searchInput.value.toLowerCase();

        const filtered = products.filter(product =>
            product.name.toLowerCase().includes(keyword)
        );

        displayProducts(filtered);
    });

}

if (categoryFilter) {

    categoryFilter.addEventListener("change", () => {

        const category = categoryFilter.value;

        if (category === "All") {
            displayProducts(products);
            return;
        }

        const filtered = products.filter(product =>
            product.category === category
        );

        displayProducts(filtered);

    });

}

loadProducts();