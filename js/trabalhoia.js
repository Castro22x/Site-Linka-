const header = document.querySelector(".header");

if (header) {
    const logo = header.querySelector(".logo img");
    const updateHeader = () => {
        const isScrolled = window.scrollY > 24;
        header.classList.toggle("is-scrolled", isScrolled);

        if (logo) {
            const source = isScrolled ? logo.dataset.scrolledSrc : logo.dataset.topSrc;
            if (source && logo.getAttribute("src") !== source) {
                logo.setAttribute("src", source);
            }
        }
    };

    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();
}

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("reveal-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach((element) => {
        element.classList.add("reveal-pending");
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach((element) => element.classList.add("reveal-visible"));
}
