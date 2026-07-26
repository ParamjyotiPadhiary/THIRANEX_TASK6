const cartContainer = document.getElementById("cart-items");
const totalPrice = document.getElementById("total-price");
const cartCount = document.getElementById("cart-count");
const clearCartBtn = document.getElementById("clear-cart");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

updateCartCount();
displayCart();

function displayCart() {

    if (!cartContainer) return;

    cartContainer.innerHTML = "";

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <h2>Your Cart is Empty</h2>
        `;
        if (totalPrice) {
            totalPrice.textContent = "₹0";
        }
        return;
    }

    let total = 0;

    cart.forEach((product, index) => {

        total += product.price;

        const item = document.createElement("div");
        item.className = "product-card";

        item.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>${product.category}</p>

                <p class="price">
                    ₹${product.price.toLocaleString()}
                </p>

                <button onclick="removeItem(${index})">
                    Remove
                </button>

            </div>
        `;

        cartContainer.appendChild(item);
    });

    if (totalPrice) {
        totalPrice.textContent = `₹${total.toLocaleString()}`;
    }
}

function removeItem(index) {

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    displayCart();
}

function updateCartCount() {

    if (cartCount) {
        cartCount.textContent = cart.length;
    }
}

if (clearCartBtn) {

    clearCartBtn.addEventListener("click", () => {

        if (confirm("Are you sure you want to clear the cart?")) {

            cart = [];

            localStorage.setItem("cart", JSON.stringify(cart));

            updateCartCount();

            displayCart();
        }

    });

}