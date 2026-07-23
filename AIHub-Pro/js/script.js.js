// Smooth Scrolling
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        const target = this.getAttribute('href');

        if (target.startsWith('#')) {
            e.preventDefault();

            document.querySelector(target).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Header Shadow on Scroll
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.4)";
    } else {
        header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.3)";
    }
});

// Reveal Animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.2
});

document.querySelectorAll(".card, .plan, .about, .contact").forEach(el => {
    el.classList.add("hidden");
    observer.observe(el);
});

// Contact Form
const form = document.querySelector("form");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    alert("Thank you! Your message has been sent.");

    form.reset();
});