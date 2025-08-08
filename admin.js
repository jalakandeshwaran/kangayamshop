const ADMIN_PASSWORD = "123456789"; // Change this
let editIndex = null; 

function login() {
    const enteredPass = document.getElementById("password").value;
    if (enteredPass === ADMIN_PASSWORD) {
        document.getElementById("login-section").style.display = "none";
        document.getElementById("admin-section").style.display = "block";
        loadProducts();
    } else {
        alert("Wrong password!");
    }
}

function addOrUpdateProduct() {
    const name = document.getElementById("name").value;
    const price = document.getElementById("price").value;
    const file = document.getElementById("imageUpload").files[0];

    if (!name || !price || (file === undefined && editIndex === null)) {
        alert("Please fill all fields!");
        return;
    }

    let products = JSON.parse(localStorage.getItem("products")) || [];

    // If updating and no new image is chosen, keep old image
    if (editIndex !== null) {
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                products[editIndex] = { name, price, image: e.target.result };
                localStorage.setItem("products", JSON.stringify(products));
                resetForm();
                loadProducts();
                alert("Product updated!");
            };
            reader.readAsDataURL(file);
        } else {
            products[editIndex].name = name;
            products[editIndex].price = price;
            localStorage.setItem("products", JSON.stringify(products));
            resetForm();
            loadProducts();
            alert("Product updated!");
        }
    } else {
        // Adding new product
        const reader = new FileReader();
        reader.onload = function(e) {
            products.push({ name, price, image: e.target.result });
            localStorage.setItem("products", JSON.stringify(products));
            resetForm();
            loadProducts();
            alert("Product added!");
        };
        reader.readAsDataURL(file);
    }
}

function loadProducts() {
    const products = JSON.parse(localStorage.getItem("products")) || [];
    const productList = document.getElementById("product-list");
    productList.innerHTML = "";

    products.forEach((product, index) => {
        const div = document.createElement("div");
        div.classList.add("product-item");
        div.innerHTML = `
            <img src="${product.image}" width="80">
            <strong>${product.name}</strong> - ₹${product.price}
            <button onclick="editProduct(${index})">Edit</button>
            <button onclick="deleteProduct(${index})">Delete</button>
        `;
        productList.appendChild(div);
    });
}

function editProduct(index) {
    const products = JSON.parse(localStorage.getItem("products")) || [];
    const product = products[index];

    document.getElementById("name").value = product.name;
    document.getElementById("price").value = product.price;
    document.getElementById("imageUpload").value = "";
    editIndex = index;
}

function deleteProduct(index) {
    let products = JSON.parse(localStorage.getItem("products")) || [];
    if (confirm("Are you sure you want to delete this product?")) {
        products.splice(index, 1);
        localStorage.setItem("products", JSON.stringify(products));
        loadProducts();
    }
}

function resetForm() {
    document.getElementById("name").value = "";
    document.getElementById("price").value = "";
    document.getElementById("imageUpload").value = "";
    editIndex = null;
}
