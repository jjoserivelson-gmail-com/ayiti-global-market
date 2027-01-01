
// AYITI GLOBAL MARKET
// Main JavaScript

let cart = [];

const searchBtn = document.getElementById("searchBtn");
const cartBtn = document.getElementById("cartBtn");
const loginBtn = document.getElementById("loginBtn");
const sellerBtn = document.getElementById("sellerBtn");

// Add products to cart
document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", () => {
        cart.push({
            name: "Clé USB 64 Go",
            price: 2000
        });

        cartBtn.textContent = `🛒 Panier (${cart.length})`;

        alert("Produit ajouté au panier !");
    });
});

// View cart
cartBtn.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Votre panier est vide.");
        return;
    }

    const total = cart.reduce(
        (sum, product) => sum + product.price,
        0
    );

    alert(
        "Votre panier :\n" +
        cart.map(p => p.name).join("\n") +
        "\n\nTotal : " + total + " HTG"
    );
});

// Search products
searchBtn.addEventListener("click", () => {
    const search = prompt("Quel produit recherchez-vous ?");

    if (search === null || search.trim() === "") {
        return;
    }

    const products = document.querySelectorAll(".product-card");

    let found = false;

    products.forEach(product => {
        const matches = product.textContent
            .toLowerCase()
            .includes(search.toLowerCase());

        product.style.display = matches ? "" : "none";

        if (matches) found = true;
    });

    if (!found) {
        alert("Aucun produit trouvé.");
    }
});

// Customer account
loginBtn.addEventListener("click", () => {
    alert("L'espace client sera bientôt disponible.");
});

// Seller account
sellerBtn.addEventListener("click", () => {
    alert("L'inscription des vendeurs sera bientôt disponible.");
});

console.log("Ayiti Global Market loaded successfully!");
