// ========================================
// NOVA - Main JavaScript
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    const navbar = document.querySelector(".nova-navbar");

    // Navbar scroll effect
    window.addEventListener("scroll", () => {

        if (window.scrollY > 30) {
            navbar.style.background = "rgba(7, 7, 10, 0.95)";
            navbar.style.borderBottom =
                "1px solid rgba(255,255,255,0.08)";
        } else {
            navbar.style.background =
                "rgba(7, 7, 10, 0.75)";
            navbar.style.borderBottom =
                "1px solid transparent";
        }

    });


    // Close mobile navbar after clicking a link
    const navLinks = document.querySelectorAll(".nav-link");
    const navbarCollapse = document.querySelector(".navbar-collapse");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            if (
                navbarCollapse.classList.contains("show")
            ) {

                const bsCollapse =
                    bootstrap.Collapse.getInstance(
                        navbarCollapse
                    );

                if (bsCollapse) {
                    bsCollapse.hide();
                }

            }

        });

    });


    // Simple dashboard animation
    const dashboard = document.querySelector(".dashboard");

    if (dashboard) {

        dashboard.addEventListener("mousemove", (event) => {

            const rect =
                dashboard.getBoundingClientRect();

            const x =
                event.clientX - rect.left;

            const y =
                event.clientY - rect.top;

            const rotateY =
                ((x / rect.width) - 0.5) * 4;

            const rotateX =
                ((y / rect.height) - 0.5) * -4;

            dashboard.style.transform = `
                perspective(1200px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateY(-4px)
            `;

        });


        dashboard.addEventListener("mouseleave", () => {

            dashboard.style.transform =
                "perspective(1200px) rotateY(-5deg)";

        });

    }

});