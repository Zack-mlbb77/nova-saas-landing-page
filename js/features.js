document.addEventListener("DOMContentLoaded", () => {

    // Navbar background on scroll

    const navbar =
        document.querySelector(".nova-navbar");


    window.addEventListener("scroll", () => {

        if (window.scrollY > 40) {

            navbar.style.background =
                "rgba(7,7,10,.96)";

            navbar.style.borderBottom =
                "1px solid rgba(255,255,255,.08)";

        } else {

            navbar.style.background =
                "rgba(7,7,10,.75)";

            navbar.style.borderBottom =
                "1px solid transparent";

        }

    });


    // Feature card mouse effect

    const cards =
        document.querySelectorAll(".feature-card");


    cards.forEach(card => {

        card.addEventListener(
            "mousemove",
            (event) => {

                const rect =
                    card.getBoundingClientRect();

                const x =
                    event.clientX - rect.left;

                const y =
                    event.clientY - rect.top;

                const rotateX =
                    ((y / rect.height) - 0.5) * -2;

                const rotateY =
                    ((x / rect.width) - 0.5) * 2;

                card.style.transform = `
                    perspective(800px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                    translateY(-8px)
                `;

            }
        );


        card.addEventListener(
            "mouseleave",
            () => {

                card.style.transform =
                    "translateY(0)";

            }
        );

    });

});