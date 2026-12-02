<<<<<<< HEAD
/* =================================
   MARVELOUS EXPRESS JAVASCRIPT
   ================================= */


/* BUSINESS INFORMATION */

// IMPORTANT:
// Replace this with your mum's real WhatsApp number.
// Use 234 followed by the number.
// Do not include + or spaces.

const BUSINESS_WHATSAPP = "2349013245918"; // Replace this with the actual business WhatsApp number.

// Replace this with the actual business address.
const BUSINESS_ADDRESS = "No 1, Rev Fr.Anthony Udogu Street, Off Obinagu Rd, Opposite St. Francis Catholic Church, Awka, Anambra State.";

const BUSINESS_PHONE = "2348035894959";


/* WHATSAPP ORDERING */

function openWhatsApp(message) {

    if (BUSINESS_WHATSAPP === "2349013245918") {
        alert("Please add the business WhatsApp number in script.js first.");
        return;
    }

    const url =
        "https://wa.me/" +
        BUSINESS_WHATSAPP +
        "?text=" +
        encodeURIComponent(message);

    window.open(url, "_blank");
}


// Individual product ordering

function orderProduct(productName) {

    const message =
        "Hello MARVELOUS EXPRESS! I would like to make an enquiry about " +
        productName +
        ". Please provide the available sizes and prices.";

    openWhatsApp(message);

}


// Bulk ordering

function orderBulk(event) {

    event.preventDefault();

    const message =
        "Hello MARVELOUS EXPRESS! I am interested in placing a bulk foodstuff order. Please provide more information.";

    openWhatsApp(message);

}


/* CONTACT BUTTONS */

document.addEventListener("DOMContentLoaded", function () {

    document.getElementById("year").textContent =
        new Date().getFullYear();

    document.getElementById("addressDisplay").textContent =
        BUSINESS_ADDRESS;

    const phoneDisplay =
        document.getElementById("phoneDisplay");

    if (phoneDisplay) {
        phoneDisplay.textContent = "+" +BUSINESS_WHATSAPP;
    }

    const call link = document.getElementById("callLink");
    if (call link) {
        call link.href = "tel:+" + BUSINESS_PHONE;
    }

   document.getElementById("addressDisplay").textContent =
    BUSINESS_ADDRESS;

const phoneDisplay = document.getElementById("phoneDisplay");

if (phoneDisplay) {
    phoneDisplay.textContent = "+" + BUSINESS_WHATSAPP;
}

const callLink = document.getElementById("callLink");

if (callLink) {
    callLink.href = "tel:+" + BUSINESS_PHONE;
}
``
    const contactMessage =
        "Hello MARVELOUS EXPRESS! I would like to make an enquiry.";

    const whatsappURL =
        "https://wa.me/" +
        BUSINESS_WHATSAPP +
        "?text=" +
        encodeURIComponent(contactMessage);

    document.getElementById("contactWhatsapp").href =
        whatsappURL;

    document.getElementById("contactOrder").href =
        whatsappURL;

    document.getElementById("floatingWhatsapp").href =
        whatsappURL;


    /* MOBILE MENU */

    const menuToggle =
        document.getElementById("menuToggle");

    const navLinks =
        document.getElementById("navLinks");

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

    });


    // Close menu after clicking a navigation link

    document.querySelectorAll(".nav-links a").forEach(function(link) {

        link.addEventListener("click", function() {

            navLinks.classList.remove("active");

        });

    });

=======
/* =================================
   MARVELOUS EXPRESS JAVASCRIPT
   ================================= */


/* BUSINESS INFORMATION */

// IMPORTANT:
// Replace this with your mum's real WhatsApp number.
// Use 234 followed by the number.
// Do not include + or spaces.

const BUSINESS_WHATSAPP = "2349013245918"; // Replace this with the actual business WhatsApp number.

// Replace this with the actual business address.
const BUSINESS_ADDRESS = "No 1, Rev Fr.Anthony Udogu Street, Off Obinagu Rd, Opposite St. Francis Catholic Church, Awka, Anambra State.";

const BUSINESS_PHONE = "2348035894959";


/* WHATSAPP ORDERING */

function openWhatsApp(message) {

    if (BUSINESS_WHATSAPP === "2349013245918") {
        alert("Please add the business WhatsApp number in script.js first.");
        return;
    }

    const url =
        "https://wa.me/" +
        BUSINESS_WHATSAPP +
        "?text=" +
        encodeURIComponent(message);

    window.open(url, "_blank");
}


// Individual product ordering

function orderProduct(productName) {

    const message =
        "Hello MARVELOUS EXPRESS! I would like to make an enquiry about " +
        productName +
        ". Please provide the available sizes and prices.";

    openWhatsApp(message);

}


// Bulk ordering

function orderBulk(event) {

    event.preventDefault();

    const message =
        "Hello MARVELOUS EXPRESS! I am interested in placing a bulk foodstuff order. Please provide more information.";

    openWhatsApp(message);

}


/* CONTACT BUTTONS */

document.addEventListener("DOMContentLoaded", function () {

    document.getElementById("year").textContent =
        new Date().getFullYear();

    document.getElementById("addressDisplay").textContent =
        BUSINESS_ADDRESS;

    const phoneDisplay =
        document.getElementById("phoneDisplay");

    if (phoneDisplay) {
        phoneDisplay.textContent = "+" +BUSINESS_WHATSAPP;
    }

    const call link = document.getElementById("callLink");
    if (call link) {
        call link.href = "tel:+" + BUSINESS_PHONE;
    }

   document.getElementById("addressDisplay").textContent =
    BUSINESS_ADDRESS;

const phoneDisplay = document.getElementById("phoneDisplay");

if (phoneDisplay) {
    phoneDisplay.textContent = "+" + BUSINESS_WHATSAPP;
}

const callLink = document.getElementById("callLink");

if (callLink) {
    callLink.href = "tel:+" + BUSINESS_PHONE;
}
``
    const contactMessage =
        "Hello MARVELOUS EXPRESS! I would like to make an enquiry.";

    const whatsappURL =
        "https://wa.me/" +
        BUSINESS_WHATSAPP +
        "?text=" +
        encodeURIComponent(contactMessage);

    document.getElementById("contactWhatsapp").href =
        whatsappURL;

    document.getElementById("contactOrder").href =
        whatsappURL;

    document.getElementById("floatingWhatsapp").href =
        whatsappURL;


    /* MOBILE MENU */

    const menuToggle =
        document.getElementById("menuToggle");

    const navLinks =
        document.getElementById("navLinks");

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

    });


    // Close menu after clicking a navigation link

    document.querySelectorAll(".nav-links a").forEach(function(link) {

        link.addEventListener("click", function() {

            navLinks.classList.remove("active");

        });

    });

>>>>>>> e5a6a397d257e1fed435ac3aeea6e132eaa6d118
});