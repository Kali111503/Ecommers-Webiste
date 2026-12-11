import { auth, db } from "./firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.18.0/firebase-auth.js";

import {
    collection,
    doc,
    setDoc,
    getDocs
} from "https://www.gstatic.com/firebasejs/12.18.0/firebase-firestore.js";


// =========================================
// PRODUCTS DATA
// =========================================

const products = [

    {
        id: 1,
        name: "Wireless Headphones",
        category: "electronics",
        price: 1499,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
    },

    {
        id: 2,
        name: "Smart Watch",
        category: "electronics",
        price: 2499,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
    },

    {
        id: 3,
        name: "Running Shoes",
        category: "shoes",
        price: 1999,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
    },

    {
        id: 4,
        name: "Men's T-Shirt",
        category: "fashion",
        price: 799,
        rating: 4.2,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
    },

    {
        id: 5,
        name: "Leather Backpack",
        category: "accessories",
        price: 1299,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62"
    },

    {
        id: 6,
        name: "Sunglasses",
        category: "accessories",
        price: 599,
        rating: 4.1,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083"
    },

    {
        id: 7,
        name: "Men's Jacket",
        category: "fashion",
        price: 2999,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5"
    },

    {
        id: 8,
        name: "Casual Sneakers",
        category: "shoes",
        price: 1799,
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77"
    }

];


// =========================================
// STORE PRODUCTS IN FIRESTORE
// =========================================

async function saveProductsToFirebase() {

    try {

        const productsRef =
            collection(db, "products");

        for (const product of products) {

            const productRef =
                doc(
                    productsRef,
                    String(product.id)
                );

            await setDoc(productRef, product);

        }

        console.log(
            "Products successfully saved to Firestore."
        );

    } catch (error) {

        console.error(
            "Error saving products:",
            error
        );

    }

}


// =========================================
// CART
// =========================================

let cart = [];


// =========================================
// GET HTML ELEMENTS
// =========================================

const productContainer =
    document.getElementById("productContainer");

const searchInput =
    document.getElementById("searchInput");

const categoryFilter =
    document.getElementById("categoryFilter");

const cartBtn =
    document.getElementById("cartBtn");

const cartModal =
    document.getElementById("cartModal");

const closeCartBtn =
    document.getElementById("closeCartBtn");

const cartItems =
    document.getElementById("cartItems");

const cartTotal =
    document.getElementById("cartTotal");

const cartCount =
    document.getElementById("cartCount");

const shopNowBtn =
    document.getElementById("shopNowBtn");

const logoutBtn =
    document.getElementById("logoutBtn");

const checkoutBtn =
    document.getElementById("checkoutBtn");


// =========================================
// CHECK LOGIN
// =========================================

onAuthStateChanged(auth, async (user) => {

    if (!user) {

        window.location.href = "login.html";

        return;
    }


    const userName =
        document.getElementById("userName");


    if (userName) {

        userName.textContent =
            "Hi, " +
            (user.displayName || user.email);
    }


    // Save products to Firebase
    await saveProductsToFirebase();


    // Display products
    displayProducts(products);


    updateCartCount();

});


// =========================================
// DISPLAY PRODUCTS
// =========================================

function displayProducts(productList) {

    if (!productContainer) {
        return;
    }


    productContainer.innerHTML = "";


    if (productList.length === 0) {

        productContainer.innerHTML = `
            <div class="no-products">
                <h2>No products found</h2>
                <p>Try another search or category.</p>
            </div>
        `;

        return;
    }


    productList.forEach((product) => {

        const card =
            document.createElement("div");


        card.className =
            "product-card";


        card.innerHTML = `

            <img
                src="${product.image}"
                alt="${product.name}"
                class="product-image"
            >

            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>

                <h3 class="product-name">
                    ${product.name}
                </h3>

                <div class="product-rating">
                    ⭐ ${product.rating}
                </div>

                <div class="product-price">
                    ₹${product.price}
                </div>

                <button
                    class="add-cart-btn"
                    data-id="${product.id}"
                    type="button"
                >
                    Add to Cart
                </button>

            </div>

        `;


        const addButton =
            card.querySelector(".add-cart-btn");


        addButton.addEventListener(
            "click",
            () => addToCart(product.id)
        );


        productContainer.appendChild(card);

    });

}


// =========================================
// ADD TO CART
// =========================================

function addToCart(productId) {

    const product =
        products.find(
            item => item.id === productId
        );


    if (!product) {
        return;
    }


    cart.push(product);


    updateCartCount();


    alert(
        product.name +
        " added to cart!"
    );

}


// =========================================
// CART COUNT
// =========================================

function updateCartCount() {

    if (!cartCount) {
        return;
    }


    cartCount.textContent =
        cart.length;

}


// =========================================
// OPEN CART
// =========================================

function openCart() {

    if (!cartModal) {
        return;
    }


    cartModal.style.display =
        "block";


    displayCart();

}


// =========================================
// CLOSE CART
// =========================================

function closeCart() {

    if (!cartModal) {
        return;
    }


    cartModal.style.display =
        "none";

}


// =========================================
// DISPLAY CART
// =========================================

function displayCart() {

    if (!cartItems || !cartTotal) {
        return;
    }


    cartItems.innerHTML = "";


    let total = 0;


    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p style="text-align:center; padding:30px;">
                Your cart is empty.
            </p>
        `;

        cartTotal.textContent = "0";

        return;
    }


    cart.forEach((product, index) => {

        total += product.price;


        const item =
            document.createElement("div");


        item.className =
            "cart-item";


        item.innerHTML = `

            <img
                src="${product.image}"
                alt="${product.name}"
            >

            <div class="cart-item-info">

                <h4>
                    ${product.name}
                </h4>

                <p>
                    ₹${product.price}
                </p>

            </div>

            <button
                class="remove-btn"
                type="button"
            >
                Remove
            </button>

        `;


        const removeButton =
            item.querySelector(".remove-btn");


        removeButton.addEventListener(
            "click",
            () => removeFromCart(index)
        );


        cartItems.appendChild(item);

    });


    cartTotal.textContent =
        total.toLocaleString("en-IN");

}


// =========================================
// REMOVE FROM CART
// =========================================

function removeFromCart(index) {

    cart.splice(index, 1);


    updateCartCount();


    displayCart();

}


// =========================================
// SEARCH
// =========================================

if (searchInput) {

    searchInput.addEventListener(
        "input",
        filterProducts
    );

}


// =========================================
// CATEGORY FILTER
// =========================================

if (categoryFilter) {

    categoryFilter.addEventListener(
        "change",
        filterProducts
    );

}


// =========================================
// FILTER PRODUCTS
// =========================================

function filterProducts() {

    const searchText =
        searchInput.value
            .toLowerCase()
            .trim();


    const category =
        categoryFilter.value;


    const filteredProducts =
        products.filter((product) => {

            const matchesSearch =
                product.name
                    .toLowerCase()
                    .includes(searchText);


            const matchesCategory =
                category === "all" ||
                product.category === category;


            return (
                matchesSearch &&
                matchesCategory
            );

        });


    displayProducts(filteredProducts);

}


// =========================================
// SHOP NOW
// =========================================

if (shopNowBtn) {

    shopNowBtn.addEventListener(
        "click",
        () => {

            document
                .getElementById("products")
                .scrollIntoView({
                    behavior: "smooth"
                });

        }
    );

}


// =========================================
// CART BUTTON
// =========================================

if (cartBtn) {

    cartBtn.addEventListener(
        "click",
        openCart
    );

}


// =========================================
// CLOSE CART BUTTON
// =========================================

if (closeCartBtn) {

    closeCartBtn.addEventListener(
        "click",
        closeCart
    );

}


// =========================================
// CLOSE CART OUTSIDE
// =========================================

if (cartModal) {

    cartModal.addEventListener(
        "click",
        (event) => {

            if (event.target === cartModal) {

                closeCart();

            }

        }
    );

}


// =========================================
// CHECKOUT
// =========================================

if (checkoutBtn) {

    checkoutBtn.addEventListener(
        "click",
        () => {

            if (cart.length === 0) {

                alert(
                    "Your cart is empty."
                );

                return;
            }


            alert(
                "Checkout feature will be added next."
            );

        }
    );

}


// =========================================
// LOGOUT
// =========================================

if (logoutBtn) {

    logoutBtn.addEventListener(
        "click",
        async () => {

            try {

                await signOut(auth);


                window.location.href =
                    "login.html";


            } catch (error) {

                console.error(
                    "Logout Error:",
                    error
                );


                alert(
                    "Logout failed. Please try again."
                );

            }

        }
    );

}