// ==========================
// AMAZON CLONE JAVASCRIPT
// ==========================

// Welcome Message
window.onload = function () {
    alert("Welcome to Amazon Clone!");
};

// Greeting According to Time
let hour = new Date().getHours();

if (hour < 12) {
    console.log("Good Morning!");
} else if (hour < 18) {
    console.log("Good Afternoon!");
} else {
    console.log("Good Evening!");
}

// Search Function
const searchBtn = document.querySelector(".search-icon");
const searchInput = document.querySelector(".search-input");

if (searchBtn && searchInput) {
    searchBtn.addEventListener("click", function () {

        let value = searchInput.value.trim();

        if (value === "") {
            alert("Please enter a product name.");
        } else {
            alert("Searching for: " + value);
        }
    });
}

// Product Selection
const products = document.querySelectorAll(".box");

products.forEach(function (item) {

    item.addEventListener("click", function () {

        let product = item.querySelector("h2").innerText;

        alert(product + " Selected");
    });

});

// Shopping Cart Counter
let count = 0;
const cart = document.querySelector(".nav-cart");

products.forEach(function (item) {

    item.addEventListener("dblclick", function () {

        count++;

        if (cart) {
            cart.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> Cart (${count})`;
        }

        alert("Item Added to Cart");

    });

});

// Product Hover Effect
products.forEach(function (item) {

    item.addEventListener("mouseenter", function () {

        item.style.transform = "scale(1.05)";
        item.style.transition = "0.3s";

    });

    item.addEventListener("mouseleave", function () {

        item.style.transform = "scale(1)";

    });

});

// Navbar Color Change
window.addEventListener("scroll", function () {

    const navbar = document.querySelector(".navbar");

    if (navbar) {

        if (window.scrollY > 100) {
            navbar.style.background = "#232F3E";
        } else {
            navbar.style.background = "#0F1111";
        }

    }

});

// Back To Top
const backTop = document.querySelector(".foot-panel1");

if (backTop) {

    backTop.addEventListener("click", function () {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });

}

// Random Offer
const offers = [

    "🎉 Flat 20% OFF on Electronics!",
    "🔥 Buy 1 Get 1 Free!",
    "🚚 Free Delivery Available!",
    "💳 Flat ₹500 Cashback!",
    "🛍️ Weekend Sale Live!"

];

let randomOffer = Math.floor(Math.random() * offers.length);

console.log("Today's Offer: " + offers[randomOffer]);

// Current Date
console.log("Today's Date: " + new Date().toDateString());

// Current Time
setInterval(function () {

    console.log("Current Time: " + new Date().toLocaleTimeString());

}, 1000);

// Confirm Before Leaving
window.onbeforeunload = function () {

    return "Are you sure you want to leave this page?";

};

// ==========================
// ADD TO CART PAGE
// ==========================

const addButtons = document.querySelectorAll(".add-cart");

addButtons.forEach(function(button){

    button.addEventListener("click",function(){

        let product =
        this.parentElement.querySelector("h2").innerText;

        let image =
        this.parentElement.querySelector(".box-image").style.backgroundImage;

        localStorage.setItem("cartProduct",product);

        localStorage.setItem("cartImage",image);

        window.location.href="cart.html";

    });

});