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
        ".philosophy-grid article, .contact-card"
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


    // Active navigation
    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach((link) => {

        link.addEventListener("click", () => {

            navLinks.forEach((item) => {
                item.classList.remove("active");
            });

            link.classList.add("active");
        });

    });


    // Simple typing effect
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

            if (!deleting) {
                typingText.textContent =
                    word.slice(0, letterIndex + 1);

                letterIndex++;

                if (letterIndex === word.length) {
                    deleting = true;
                    setTimeout(type, 1200);
                    return;
                }

            } else {

                typingText.textContent =
                    word.slice(0, letterIndex - 1);

                letterIndex--;

                if (letterIndex === 0) {
                    deleting = false;
                    wordIndex = (wordIndex + 1) % words.length;
                }
            }

            setTimeout(type, deleting ? 55 : 90);
        }

        type();
    }


    // Small mouse glow
    const glow = document.querySelector(".mouse-glow");

    if (glow) {

        window.addEventListener("mousemove", (event) => {

            glow.style.left = event.clientX + "px";
            glow.style.top = event.clientY + "px";

        });

    }


    // Simple stat counters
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

});