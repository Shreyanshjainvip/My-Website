document.addEventListener("DOMContentLoaded", () => {

    // Current year
    const year = document.querySelector("#current-year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // Scroll reveal
    const revealItems = document.querySelectorAll(
        ".section, .stat-card, .project-card, .skill-group, " +
        ".experience-card, .achievement-card, .timeline-item, " +
        ".philosophy-grid article, .contact-card, .hero-card"
    );

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (!entry.isIntersecting) return;

                entry.target.classList.add("visible");
                observer.unobserve(entry.target);

            });

        },
        {
            threshold: 0.12
        }
    );

    revealItems.forEach((item) => {

        item.classList.add("reveal");
        revealObserver.observe(item);

    });


    // Back to top
    const backButton = document.querySelector("#back-to-top");

    if (backButton) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > 500) {
                backButton.classList.add("show");
            } else {
                backButton.classList.remove("show");
            }

        });

        backButton.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // Typing effect
    const typingText = document.querySelector("#typing-text");

    if (typingText) {

        const words = [
            "Developer",
            "Game Creator",
            "QA Tester",
            "Idea Specialist",
            "Problem Solver"
        ];

        let wordIndex = 0;
        let letterIndex = 0;
        let deleting = false;

        function type() {

            const word = words[wordIndex];

            typingText.textContent = deleting
                ? word.slice(0, letterIndex--)
                : word.slice(0, ++letterIndex);

            if (!deleting && letterIndex === word.length) {

                deleting = true;

                setTimeout(type, 1200);
                return;

            }

            if (deleting && letterIndex === 0) {

                deleting = false;
                wordIndex = (wordIndex + 1) % words.length;

            }

            setTimeout(type, deleting ? 55 : 90);

        }

        type();

    }


    // Transparent cursor lens
    const lens = document.querySelector(".cursor-lens");
    const dot = document.querySelector(".cursor-dot");

    if (lens && dot && window.innerWidth > 650) {

        let mouseX = -200;
        let mouseY = -200;

        let lensX = -200;
        let lensY = -200;

        window.addEventListener("mousemove", (event) => {

            mouseX = event.clientX;
            mouseY = event.clientY;

            dot.style.transform =
                `translate(${mouseX}px, ${mouseY}px)`;

        });

        function animateCursor() {

            lensX += (mouseX - lensX) * 0.14;
            lensY += (mouseY - lensY) * 0.14;

            lens.style.transform =
                `translate(${lensX}px, ${lensY}px)`;

            requestAnimationFrame(animateCursor);

        }

        animateCursor();

    }


    // Stat counters
    const counters = document.querySelectorAll("[data-count]");

    const counterObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (!entry.isIntersecting) return;

                const counter = entry.target;
                const target = Number(counter.dataset.count);

                let current = 0;

                const timer = setInterval(() => {

                    current++;

                    counter.textContent = current;

                    if (current >= target) {
                        clearInterval(timer);
                    }

                }, 120);

                observer.unobserve(counter);

            });

        },
        {
            threshold: 0.7
        }
    );

    counters.forEach((counter) => {
        counterObserver.observe(counter);
    });


    // Scroll progress
    const progress = document.querySelector(".scroll-progress");

    window.addEventListener("scroll", () => {

        if (!progress) return;

        const scrollable =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const percentage =
            (window.scrollY / scrollable) * 100;

        progress.style.width =
            `${Math.min(percentage, 100)}%`;

    });


    // Active navigation while scrolling
    const sections =
        document.querySelectorAll("main section[id]");

    const navLinks =
        document.querySelectorAll(".nav-links a");

    const navObserver = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (!entry.isIntersecting) return;

                navLinks.forEach((link) => {

                    const target =
                        link.getAttribute("href");

                    link.classList.toggle(
                        "active",
                        target === `#${entry.target.id}`
                    );

                });

            });

        },
        {
            threshold: 0.35
        }
    );

    sections.forEach((section) => {
        navObserver.observe(section);
    });

});
