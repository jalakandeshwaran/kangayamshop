// Load products from localStorage
function loadProducts() {
    const products = JSON.parse(localStorage.getItem("products")) || [];
    const container = document.getElementById("product-container");
    container.innerHTML = "";

    products.forEach(product => {
        const card = document.createElement("div");
        card.classList.add("product-card");
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <h2>${product.name}</h2>
                <p class="price">₹${product.price}</p>
            </div>
        `;
        container.appendChild(card);
    });
}

window.onload = loadProducts;
