function initializeProducts() {
  const filterButtons = document.querySelectorAll(
    "[data-category-filter]"
  );

  const productCards = document.querySelectorAll(
    "[data-product-card]"
  );

  // Si la sección no existe, no ejecutar nada
  if (!filterButtons.length || !productCards.length) return;

  // Paleta automática de colores
  const categoryColors = [
    "category-color-0",
    "category-color-1",
    "category-color-2",
    "category-color-3",
    "category-color-4",
    "category-color-5",
    "category-color-6",
    "category-color-7",
    "category-color-8",
    "category-color-9",
  ];

  // Detectar categorías disponibles
  const categories = [
    ...new Set(
      Array.from(productCards).map(
        (card) => card.dataset.category
      )
    ),
  ];

  // Asignar un color a cada categoría
  const categoryColorMap = new Map();

  categories.forEach((category, index) => {
    categoryColorMap.set(
      category,
      categoryColors[index % categoryColors.length]
    );
  });

  // Aplicar colores a las etiquetas
  productCards.forEach((card) => {
    const category = card.dataset.category;
    const badge = card.querySelector("[data-category-badge]");

    if (!badge) return;

    const colorClass = categoryColorMap.get(category);

    if (colorClass) {
      badge.classList.add(colorClass);
    }
  });

  // Eventos de filtrado
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.dataset.categoryFilter;

      // Evitar repetir el filtro activo
      if (button.getAttribute("aria-pressed") === "true") return;

      // Actualizar apariencia de los botones
      filterButtons.forEach((filterButton) => {
        const isActive = filterButton === button;

        filterButton.setAttribute("aria-pressed", String(isActive));

        filterButton.classList.toggle("bg-orange-600", isActive);
        filterButton.classList.toggle("text-white", isActive);

        filterButton.classList.toggle("bg-gray-100", !isActive);
        filterButton.classList.toggle("text-gray-700", !isActive);
      });

      // Filtrar productos
      productCards.forEach((card) => {
        const shouldShow =
          selectedCategory === "Todos" ||
          card.dataset.category === selectedCategory;

        if (!shouldShow) {
          card.classList.add("product-hidden");
          return;
        }

        // Mostrar el producto antes de animarlo
        card.classList.remove("product-hidden");

        // Animación de entrada
        card.animate(
          [
            {
              opacity: 0,
              transform: "translateY(12px)",
            },
            {
              opacity: 1,
              transform: "translateY(0)",
            },
          ],
          {
            duration: 280,
            delay: Array.from(productCards)
              .filter((item) => {
                return (
                  selectedCategory === "Todos" ||
                  item.dataset.category === selectedCategory
                );
              })
              .indexOf(card) * 35,
            easing: "ease-out",
          }
        );
      });
    });
  });
}

// Inicialización compatible con la carga de Astro
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeProducts, {
    once: true,
  });
} else {
  initializeProducts();
}
