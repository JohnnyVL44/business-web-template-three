function initializeReveal() {
  const elements = document.querySelectorAll("[data-reveal]");

  if (!elements.length) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  if (prefersReducedMotion.matches) return;

  let lastScrollY = window.scrollY;
  let direction = "up";

  window.addEventListener(
    "scroll",
    () => {
      const currentScrollY = window.scrollY;

      direction = currentScrollY >= lastScrollY ? "up" : "down";

      lastScrollY = currentScrollY;
    },
    { passive: true }
  );

  document.documentElement.classList.add("has-reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.dataset.reveal = direction;
        entry.target.classList.add("is-visible");

        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.15,
    }
  );

  elements.forEach((element) => observer.observe(element));
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeReveal, {
    once: true,
  });
} else {
  initializeReveal();
}
