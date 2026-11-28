
function initializeHero() {
  const hero = document.querySelector("[data-hero]");

  if (!hero) return;

  const slides = Array.from(
    hero.querySelectorAll("[data-hero-slide]")
  );

  const prevButton = hero.querySelector("[data-hero-prev]");
  const nextButton = hero.querySelector("[data-hero-next]");

  if (slides.length <= 1) return;

  let currentIndex = 0;

  function showSlide(index) {
    currentIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      const isActive = i === currentIndex;

      slide.classList.toggle("opacity-100", isActive);
      slide.classList.toggle("opacity-0", !isActive);

      slide.setAttribute("aria-hidden", String(!isActive));
    });
  }

  prevButton?.addEventListener("click", () => {
    showSlide(currentIndex - 1);
  });

  nextButton?.addEventListener("click", () => {
    showSlide(currentIndex + 1);
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeHero, {
    once: true,
  });
} else {
  initializeHero();
}
