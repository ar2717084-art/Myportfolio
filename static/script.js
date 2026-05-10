/* ===========================
   CUSTOM CURSOR
=========================== */

const cursor = document.getElementById("cursor");
const follower = document.getElementById("cursorFollower");

if (cursor && follower && window.innerWidth > 600) {

    let mouseX = 0;
    let mouseY = 0;

    let followerX = 0;
    let followerY = 0;

    document.addEventListener("mousemove", (e) => {

        mouseX = e.clientX;
        mouseY = e.clientY;

        cursor.style.left = mouseX + "px";
        cursor.style.top = mouseY + "px";
    });

    function animateFollower() {

        followerX += (mouseX - followerX) * 0.12;
        followerY += (mouseY - followerY) * 0.12;

        follower.style.left = followerX + "px";
        follower.style.top = followerY + "px";

        requestAnimationFrame(animateFollower);
    }

    animateFollower();

    document.querySelectorAll("a, button, .skill-card, .project-card").forEach(el => {

        el.addEventListener("mouseenter", () => {

            cursor.style.transform = "translate(-50%, -50%) scale(2.5)";
            cursor.style.background = "rgba(0,245,255,0.35)";

            follower.style.transform = "translate(-50%, -50%) scale(0.5)";
        });

        el.addEventListener("mouseleave", () => {

            cursor.style.transform = "translate(-50%, -50%) scale(1)";
            cursor.style.background = "var(--cyan)";

            follower.style.transform = "translate(-50%, -50%) scale(1)";
        });

    });
}


/* ===========================
   NAVBAR SCROLL
=========================== */

const navbar = document.getElementById("navbar");

if (navbar) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 30) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

    });

}


/* ===========================
   MOBILE MENU
=========================== */

const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

if (hamburger && mobileMenu) {

    hamburger.addEventListener("click", () => {

        mobileMenu.classList.toggle("open");

        const spans = hamburger.querySelectorAll("span");

        if (mobileMenu.classList.contains("open")) {

            spans[0].style.transform = "rotate(45deg) translate(5px, 5px)";
            spans[1].style.opacity = "0";
            spans[2].style.transform = "rotate(-45deg) translate(5px, -5px)";

        } else {

            spans.forEach(span => {

                span.style.transform = "";
                span.style.opacity = "";

            });

        }

    });

}

function closeMobile() {

    if (mobileMenu) {
        mobileMenu.classList.remove("open");
    }

    if (hamburger) {

        const spans = hamburger.querySelectorAll("span");

        spans.forEach(span => {

            span.style.transform = "";
            span.style.opacity = "";

        });

    }

}


/* ===========================
   TYPEWRITER EFFECT
=========================== */

const typewriterEl = document.getElementById("typewriter");

if (typewriterEl) {

    const phrases = [
        "Muhammad Rehman",
        "Data Scientist",
        "ML Engineer",
        "Python Developer",
        "Problem Solver"
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {

        const current = phrases[phraseIndex];

        if (!deleting) {

            typewriterEl.textContent = current.substring(0, charIndex + 1);

            charIndex++;

            if (charIndex === current.length) {

                deleting = true;

                setTimeout(typeEffect, 1800);

                return;
            }

        } else {

            typewriterEl.textContent = current.substring(0, charIndex - 1);

            charIndex--;

            if (charIndex === 0) {

                deleting = false;

                phraseIndex++;

                if (phraseIndex >= phrases.length) {
                    phraseIndex = 0;
                }

            }

        }

        setTimeout(typeEffect, deleting ? 50 : 100);
    }

    setTimeout(typeEffect, 800);

}


/* ===========================
   REVEAL ANIMATION
=========================== */

const revealElements = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right, .reveal-card"
);

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

        }

    });

}, {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
});

revealElements.forEach(el => {
    revealObserver.observe(el);
});


/* ===========================
   ACTIVE NAV LINK
=========================== */

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navLinks.forEach(link => {
                link.style.color = "";
            });

            const activeLink = document.querySelector(
                `.nav-links a[href="#${entry.target.id}"]`
            );

            if (activeLink) {
                activeLink.style.color = "var(--cyan)";
            }

        }

    });

}, {
    threshold: 0.4
});

sections.forEach(section => {
    sectionObserver.observe(section);
});


/* ===========================
   HERO STATS COUNTER
=========================== */

function animateCounter(element, target, duration = 1500) {

    let start = 0;

    const increment = target / (duration / 16);

    const timer = setInterval(() => {

        start += increment;

        if (start >= target) {

            element.textContent = target + "+";

            clearInterval(timer);

        } else {

            element.textContent = Math.floor(start) + "+";

        }

    }, 16);

}

const statsSection = document.querySelector(".hero-stats");

if (statsSection) {

    const statsObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const stats = entry.target.querySelectorAll(".stat-num");

                stats.forEach(stat => {

                    const number = parseInt(stat.textContent);

                    if (!isNaN(number)) {
                        animateCounter(stat, number);
                    }

                });

                statsObserver.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.5
    });

    statsObserver.observe(statsSection);

}


/* ===========================
   CONTACT FORM
=========================== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function () {

        const button = this.querySelector("button");

        if (button) {

            button.disabled = true;

            button.innerHTML = `
                <i class="fa-solid fa-spinner fa-spin"></i>
                Sending...
            `;

        }

    });

}


/* ===========================
   HERO PARALLAX TEXT
=========================== */

const heroBgText = document.querySelector(".hero-bg-text");

if (heroBgText) {

    window.addEventListener("scroll", () => {

        const y = window.scrollY;

        heroBgText.style.transform =
            `translate(-50%, calc(-50% + ${y * 0.25}px))`;

    });

}


/* ===========================
   SMOOTH SCROLL CLOSE MOBILE
=========================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function () {

        closeMobile();

    });

});


/* ===========================
   PAGE LOADED
=========================== */

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

    console.log(
        "%c Rehman Portfolio Loaded Successfully ✓",
        "color:#00f5ff;font-size:14px;font-weight:bold;"
    );

});
