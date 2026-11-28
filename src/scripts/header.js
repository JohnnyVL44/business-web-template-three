function initializeHeader() {
  const toggle = document.querySelector("#menu-toggle");
  const mobileMenu = document.querySelector("#mobile-menu");
  const openIcon = document.querySelector("#menu-open-icon");
  const closeIcon = document.querySelector("#menu-close-icon");

  // Evitar errores si el header no existe
  if (!toggle || !mobileMenu || !openIcon || !closeIcon) return;

  function openMenu() {
    mobileMenu.classList.remove("hidden");
    mobileMenu.classList.add("flex");

    openIcon.classList.add("hidden");
    closeIcon.classList.remove("hidden");

    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Cerrar menú");
  }

  function closeMenu() {
    mobileMenu.classList.add("hidden");
    mobileMenu.classList.remove("flex");

    openIcon.classList.remove("hidden");
    closeIcon.classList.add("hidden");

    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menú");
  }

  // Abrir y cerrar menú
  toggle.addEventListener("click", () => {
    const isExpanded =
      toggle.getAttribute("aria-expanded") === "true";

    if (isExpanded) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Cerrar al seleccionar un enlace
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Cerrar al pasar a escritorio
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) {
      closeMenu();
    }
  });
}

// Inicializar correctamente
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeHeader, {
    once: true,
  });
} else {
  initializeHeader();
}
