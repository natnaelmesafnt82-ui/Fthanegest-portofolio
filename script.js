const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const navItems = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll(".page-section");

// Show Home first
function showSection(sectionId) {
    sections.forEach(function(section) {
        section.classList.remove("active-section");
    });

    navItems.forEach(function(link) {
        link.classList.remove("active");
    });

    const selectedSection = document.getElementById(sectionId);

    if (selectedSection) {
        selectedSection.classList.add("active-section");
    }

    const selectedLink = document.querySelector(
        '.nav-links a[href="#' + sectionId + '"]'
    );

    if (selectedLink) {
        selectedLink.classList.add("active");
    }

    navLinks.classList.remove("show");
    menuToggle.textContent = "☰";

    window.scrollTo(0, 0);
}

// Navigation buttons
navItems.forEach(function(link) {
    link.addEventListener("click", function(event) {
        event.preventDefault();

        const sectionId = link.getAttribute("href").substring(1);
        showSection(sectionId);
    });
});

// Mobile menu
menuToggle.addEventListener("click", function() {
    navLinks.classList.toggle("show");

    menuToggle.textContent =
        navLinks.classList.contains("show") ? "✕" : "☰";
});

// Discover More and Contact Me buttons
document.querySelectorAll(".hero-content .btn").forEach(function(button) {
    button.addEventListener("click", function(event) {
        event.preventDefault();

        const sectionId = button.getAttribute("href").substring(1);
        showSection(sectionId);
    });
});

// Initial page
showSection("home");

// Copyright year
document.getElementById("currentYear").textContent =
    new Date().getFullYear();
