
// ==============================
// IMAGE CAROUSEL
// ==============================

const slides = document.querySelectorAll(".image-carrousel-slide");
const dots = document.querySelectorAll(".image-carrousel-dot");

const previousImage = document.getElementById("previousImage");
const nextImage = document.getElementById("nextImage");

let currentImage = 0;
let autoSlide;

function showSlide(index) {

    slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === index);
    });

    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === index);
    });

    currentImage = index;
}

function nextSlide() {
    showSlide((currentImage + 1) % slides.length);
}

function previousSlide() {
    showSlide((currentImage - 1 + slides.length) % slides.length);
}

function startAutoSlide() {
    clearInterval(autoSlide);

    autoSlide = setInterval(() => {
        nextSlide();
    }, 5000);
}

nextImage.addEventListener("click", () => {
    nextSlide();
    startAutoSlide();
});

previousImage.addEventListener("click", () => {
    previousSlide();
    startAutoSlide();
});

dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        showSlide(index);
        startAutoSlide();
    });
});

startAutoSlide();


// ==============================
// MOBILE NAVIGATION
// ==============================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);
});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");
    });

});


// ==============================
// SCROLL REVEAL ANIMATION
// ==============================

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            revealObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


// ==============================
// ANIMATED SKILL PROGRESS BARS
// ==============================

const skillCards = document.querySelectorAll(".skill-card");

const skillObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const card = entry.target;

            const progress = card.querySelector(".progress");
            const percentage = card.querySelector(".percentage");

            const target = Number(percentage.dataset.target);

            // Animate progress bar
            progress.style.width = target + "%";

            // Animate percentage counter
            let count = 0;

            const duration = 1400;
            const interval = 20;
            const increment = target / (duration / interval);

            const counter = setInterval(() => {

                count += increment;

                if (count >= target) {
                    count = target;
                    clearInterval(counter);
                }

                percentage.textContent = Math.round(count) + "%";

            }, interval);

            skillObserver.unobserve(card);
        }

    });

}, {
    threshold: 0.35
});

skillCards.forEach(card => {
    skillObserver.observe(card);
});


// ==============================
// CONTACT FORM
// ==============================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    alert(
        "Thank you, " + name +
        "! ♡ Your message has been received."
    );

    contactForm.reset();

});
