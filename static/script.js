/* ===========================
   CUSTOM CURSOR
=========================== */
const cursor = document.getElementById("cursor");
const follower = document.getElementById("cursorFollower");

if (cursor && follower && window.innerWidth > 600) {
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.left = mouseX + "px";
        cursor.style.top = mouseY + "px";
    });

    function animateFollower() {
        followerX += (mouseX - followerX) * 0.11;
        followerY += (mouseY - followerY) * 0.11;
        follower.style.left = followerX + "px";
        follower.style.top = followerY + "px";
        requestAnimationFrame(animateFollower);
    }
    animateFollower();

    document.querySelectorAll("a, button, .skill-card, .project-card").forEach(el => {
        el.addEventListener("mouseenter", () => {
            cursor.style.width = "20px";
            cursor.style.height = "20px";
            cursor.style.background = "rgba(0,229,255,0.3)";
            follower.style.width = "50px";
            follower.style.height = "50px";
        });
        el.addEventListener("mouseleave", () => {
            cursor.style.width = "8px";
            cursor.style.height = "8px";
            cursor.style.background = "var(--cyan)";
            follower.style.width = "32px";
            follower.style.height = "32px";
        });
    });
}


/* ===========================
   NAVBAR SCROLL
=========================== */
const navbar = document.getElementById("navbar");
if (navbar) {
    window.addEventListener("scroll", () => {
        navbar.classList.toggle("scrolled", window.scrollY > 30);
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
            spans.forEach(s => { s.style.transform = ""; s.style.opacity = ""; });
        }
    });
}

function closeMobile() {
    if (mobileMenu) mobileMenu.classList.remove("open");
    if (hamburger) {
        hamburger.querySelectorAll("span").forEach(s => { s.style.transform = ""; s.style.opacity = ""; });
    }
}


/* ===========================
   TYPEWRITER EFFECT — FIXED
   Uses border-right on span, not ::after pseudo-element with content
   Avoids the "Rehman|" display issue
=========================== */
const typewriterEl = document.getElementById("typewriter");

if (typewriterEl) {
    // FIXED: "Muhammad Rehman" is first, then role titles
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
    let isPaused = false;

    function typeEffect() {
        if (isPaused) return;

        const current = phrases[phraseIndex];

        if (!deleting) {
            charIndex++;
            typewriterEl.textContent = current.substring(0, charIndex);

            if (charIndex === current.length) {
                isPaused = true;
                setTimeout(() => {
                    isPaused = false;
                    deleting = true;
                    typeEffect();
                }, 2000);
                return;
            }
            setTimeout(typeEffect, 95);
        } else {
            charIndex--;
            typewriterEl.textContent = current.substring(0, charIndex);

            if (charIndex === 0) {
                deleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                setTimeout(typeEffect, 350);
                return;
            }
            setTimeout(typeEffect, 45);
        }
    }

    setTimeout(typeEffect, 900);
}


/* ===========================
   REVEAL ANIMATION
=========================== */
const revealElements = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-card");

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
    });
}, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });

revealElements.forEach(el => revealObserver.observe(el));


/* ===========================
   ACTIVE NAV LINK
=========================== */
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => link.classList.remove("active"));
            const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
            if (active) active.classList.add("active");
        }
    });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));


/* ===========================
   HERO STATS COUNTER
=========================== */
function animateCounter(el, target, duration = 1200) {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
        start += step;
        if (start >= target) {
            el.textContent = target + "+";
            clearInterval(timer);
        } else {
            el.textContent = Math.floor(start) + "+";
        }
    }, 16);
}

const heroStats = document.querySelector(".hero-stats");
if (heroStats) {
    const statsObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll(".stat-num").forEach(el => {
                    const n = parseInt(el.dataset.target || el.textContent);
                    if (!isNaN(n)) animateCounter(el, n);
                });
                statsObs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    statsObs.observe(heroStats);
}


/* ===========================
   SMOOTH SCROLL + CLOSE MOBILE
=========================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", () => closeMobile());
});


/* ===========================
   SKILL CARD MOUSE GLOW EFFECT
=========================== */
document.querySelectorAll(".skill-card, .project-card").forEach(card => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty("--mouse-x", x + "%");
        card.style.setProperty("--mouse-y", y + "%");
    });
});


/* ===========================
   PAGE LOADED
=========================== */
window.addEventListener("load", () => {
    document.body.classList.add("loaded");
    console.log("%c✓ Rehman Portfolio Loaded", "color:#00e5ff;font-size:14px;font-weight:bold;");
});