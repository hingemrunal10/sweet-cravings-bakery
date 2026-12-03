document.addEventListener("DOMContentLoaded", function () {

    // Mobile navigation
    const menuToggle = document.getElementById("menu-toggle");
    const navbarMenu = document.getElementById("navbar-menu");

    if (menuToggle && navbarMenu) {

        function closeMenu() {
            navbarMenu.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
            menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
        }

        function toggleMenu() {
            const isOpen = navbarMenu.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

            menuToggle.innerHTML = isOpen
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>';
        }

        menuToggle.addEventListener("click", toggleMenu);

        navbarMenu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", function (event) {
            if (
                navbarMenu.classList.contains("active") &&
                !navbarMenu.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 850) {
                closeMenu();
            }
        });
    }


    // Immersive flavour slider
    const track = document.getElementById("flavour-track");

    if (track) {

        const slides = Array.from(
            track.querySelectorAll(".flavour-slide")
        );

        const previousButton = document.getElementById("slide-prev");
        const nextButton = document.getElementById("slide-next");
        const dotsContainer = document.getElementById("slider-dots");
        const currentCounter = document.getElementById("current-slide");

        let currentIndex = 0;
        let touchStartX = 0;
        let touchEndX = 0;

        const dots = dotsContainer
            ? Array.from(dotsContainer.querySelectorAll(".slider-dot"))
            : [];

        function showSlide(index) {

            if (!slides.length) return;

            currentIndex = (index + slides.length) % slides.length;

            slides.forEach(function (slide, slideIndex) {
                const isActive = slideIndex === currentIndex;

                slide.classList.toggle("active", isActive);
                slide.setAttribute("aria-hidden", String(!isActive));
            });

            dots.forEach(function (dot, dotIndex) {
                const isActive = dotIndex === currentIndex;

                dot.classList.toggle("active", isActive);
                dot.setAttribute("aria-current", isActive ? "true" : "false");
            });

            if (currentCounter) {
                currentCounter.textContent = String(currentIndex + 1).padStart(2, "0");
            }
        }

        if (previousButton) {
            previousButton.addEventListener("click", function () {
                showSlide(currentIndex - 1);
            });
        }

        if (nextButton) {
            nextButton.addEventListener("click", function () {
                showSlide(currentIndex + 1);
            });
        }

        dots.forEach(function (dot, index) {
            dot.addEventListener("click", function () {
                showSlide(index);
            });
        });

        // Touch and swipe support
        track.addEventListener("touchstart", function (event) {
            touchStartX = event.changedTouches[0].screenX;
        }, { passive: true });

        track.addEventListener("touchend", function (event) {
            touchEndX = event.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });

        // Mouse drag support
        track.addEventListener("mousedown", function (event) {
            touchStartX = event.clientX;
        });

        track.addEventListener("mouseup", function (event) {
            touchEndX = event.clientX;
            handleSwipe();
        });

        function handleSwipe() {
            const difference = touchStartX - touchEndX;

            if (Math.abs(difference) < 50) return;

            if (difference > 0) {
                showSlide(currentIndex + 1);
            } else {
                showSlide(currentIndex - 1);
            }
        }

        // Keyboard support
        document.addEventListener("keydown", function (event) {
            if (event.key === "ArrowRight") {
                showSlide(currentIndex + 1);
            }

            if (event.key === "ArrowLeft") {
                showSlide(currentIndex - 1);
            }
        });

        showSlide(0);
    }


    // Footer year
    const currentYear = document.getElementById("current-year");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // Smooth scrolling for page sections
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

});