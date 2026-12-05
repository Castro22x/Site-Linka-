const header = document.querySelector('.blue-article-page .header');

if (header) {
    const logo = header.querySelector('.logo img');

    const updateHeader = () => {
        const isScrolled = window.scrollY > 24;
        header.classList.toggle('is-scrolled', isScrolled);

        if (logo) {
            const source = isScrolled ? logo.dataset.scrolledSrc : logo.dataset.topSrc;
            if (source && logo.getAttribute('src') !== source) {
                logo.setAttribute('src', source);
            }
        }
    };

    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();
}
