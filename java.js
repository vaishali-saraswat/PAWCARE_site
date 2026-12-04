
// 1. Select Menu Button and Navigation

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");


// 2. Open and Close Mobile Menu

menuButton.addEventListener("click", function() {

    navLinks.classList.toggle("show");

});


// 3. Close Menu After Clicking a Link

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("show");

    });

});


// 4. Scroll Animation

const sections = document.querySelectorAll(
    ".hero, .section, .cta"
);

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

        }

    });

}, {
    threshold: 0.1
});


// 5. Apply Animation to Sections

sections.forEach(function(section) {

    section.classList.add("reveal");

    observer.observe(section);

});


// 6. Console Message

console.log("Welcome to PawCare Services!");

