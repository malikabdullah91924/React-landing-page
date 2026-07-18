
const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");
const navLinks = document.querySelectorAll("#nav a");

// Menu Open / Close
menuBtn.addEventListener("click", function () {
    nav.classList.toggle("active");
});

// Link par click karte hi menu band ho jaye
navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        nav.classList.remove("active");
    });
});