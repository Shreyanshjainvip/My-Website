/* =========================================
   MYSTERIOUS--! PORTFOLIO
   Small JS layer
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {


    /* =====================================
       CURRENT YEAR
       ===================================== */

    const year = document.querySelector("#current-year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    /* =====================================
       SCROLL REVEAL
       ===================================== */

    const revealItems = document.querySelectorAll(
        ".section, " +
        ".stat-card, " +
        ".project-card, " +
        ".skill-group, " +
        ".experience-card, " +
        ".achievement-card, " +
        ".timeline-item, " +
        ".philosophy-grid article, " +
        ".contact-card"
    );


    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);
                }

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


    /* =====================================
       BACK TO TOP
       ===================================== */

    const backButton =
        document.querySelector("#back-to-top");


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


    /* =====================================
       NAV LINK FEEDBACK
       ===================================== */

    const navLinks =
        document.querySelectorAll(".nav-links a");


    navLinks.forEach((link) => {

        link.addEventListener("click", () => {

            navLinks.forEach((item) => {
                item.classList.remove("active");
            });

            link.classList.add("active");

        });

    });

});