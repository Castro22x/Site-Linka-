const header = document.querySelector('.header');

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

const track = document.querySelector('.carrosel-track');

if (track) {
	const slides = Array.from(track.children);
	const previousButton = document.querySelector('.feedback-prev');
	const nextButton = document.querySelector('.feedback-next');
	let activeIndex = 0;

	const getStep = () => {
		const slideWidth = track.children[0].getBoundingClientRect().width;
		const gap = parseFloat(getComputedStyle(track).gap) || 0;
		return slideWidth + gap;
	};

	const moveToActiveSlide = () => {
		track.style.transform = `translateX(${-activeIndex * getStep()}px)`;
		previousButton.disabled = activeIndex === 0;
		nextButton.disabled = activeIndex === slides.length - 1;
	};

	const moveBy = (amount) => {
		activeIndex = Math.max(0, Math.min(slides.length - 1, activeIndex + amount));
		moveToActiveSlide();
	};

	previousButton.addEventListener('click', () => moveBy(-1));
	nextButton.addEventListener('click', () => moveBy(1));

	window.addEventListener('resize', moveToActiveSlide);

	moveToActiveSlide();
}


