
/* =========================================
   ZIGGS — WEBSITE INTERACTIONS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // NAVBAR SCROLL EFFECT

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });


    // MOBILE NAVIGATION

    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");

    menuToggle.addEventListener("click", () => {

        const isOpen = navMenu.classList.toggle("active");

        menuToggle.classList.toggle("active");
        menuToggle.setAttribute("aria-expanded", isOpen);

    });


    // DISCOVER DROPDOWN

    const dropdown = document.querySelector(".nav-dropdown");
    const dropdownToggle = document.querySelector(".dropdown-toggle");

    dropdownToggle.addEventListener("click", (event) => {

        event.stopPropagation();

        const isOpen = dropdown.classList.toggle("open");

        dropdownToggle.setAttribute("aria-expanded", isOpen);

    });


    // CLOSE MENU AFTER NAVIGATION

    document.querySelectorAll(".nav-menu a").forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("active");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            dropdown.classList.remove("open");
            dropdownToggle.setAttribute("aria-expanded", "false");

        });

    });


    // CLOSE DROPDOWN WHEN CLICKING OUTSIDE

    document.addEventListener("click", (event) => {

        if (!dropdown.contains(event.target)) {

            dropdown.classList.remove("open");
            dropdownToggle.setAttribute("aria-expanded", "false");

        }

    });


    // SCROLL REVEAL ANIMATION

    const revealElements = document.querySelectorAll(
        ".introduction, .section-heading, .collection-card, " +
        ".bespoke-image, .bespoke-content, .fabric-card, " +
        ".craft-content, .craft-image, .testimonial-content, " +
        ".appointment-content"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });


    // GSAP HERO ANIMATION

    if (typeof gsap !== "undefined") {

        const heroTimeline = gsap.timeline({
            defaults: {
                ease: "power3.out"
            }
        });

        heroTimeline
            .from(".hero-eyebrow", {
                opacity: 0,
                y: 25,
                duration: 0.8
            })
            .from(".hero h1", {
                opacity: 0,
                y: 45,
                duration: 1
            }, "-=0.4")
            .from(".hero-description", {
                opacity: 0,
                y: 25,
                duration: 0.8
            }, "-=0.5")
            .from(".hero-buttons .btn", {
                opacity: 0,
                y: 20,
                duration: 0.6,
                stagger: 0.15
            }, "-=0.4");

    }

});

/* =====================================
   ZIGGS - CONTACT FORM
===================================== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const phone = document.getElementById("contactPhone").value.trim();
        const subject = document.getElementById("contactSubject").value;
        const message = document.getElementById("contactMessage").value.trim();

        const status = document.getElementById("contactStatus");

        if (!name || !email || !phone || !subject || !message) {
            status.textContent = "Please complete all the fields.";
            return;
        }

        status.textContent = "Thank you, " + name + "! Your enquiry has been prepared.";

        contactForm.reset();

    });

}

function moveFabric(direction) {
    const track = document.getElementById("fabricTrack");

    if (track) {
        const card = track.querySelector(".fabric-card");
        const gap = 25;

        track.scrollBy({
            left: direction * (card.offsetWidth + gap),
            behavior: "smooth"
        });
    }
}
