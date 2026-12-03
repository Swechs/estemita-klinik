(() => {
  const labels = {
    Cilt: "cilt bakımı",
    Epilasyon: "epilasyon",
    Vücut: "vücut bakımı",
  };
  document.querySelectorAll("[data-catalog]").forEach((catalog) => {
    const filters = catalog.querySelector(".filters");
    const buttons = Array.from(filters.querySelectorAll("button"));
    const cards = Array.from(catalog.querySelectorAll("[data-category]"));
    const status = catalog.querySelector("[data-filter-status]");
    filters.hidden = false;
    buttons.forEach((button) =>
      button.addEventListener("click", () => {
        const filter = button.dataset.filter;
        buttons.forEach((item) =>
          item.setAttribute("aria-pressed", String(item === button)),
        );
        cards.forEach((card) => {
          card.hidden = filter !== "Tümü" && card.dataset.category !== filter;
        });
        status.textContent =
          (labels[filter] || "Tüm kategoriler") +
          " · " +
          cards.filter((card) => !card.hidden).length +
          " hizmet gösteriliyor.";
      }),
    );
  });
  const menu = document.querySelector(".nav-mobile");
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu && menu.open) {
      menu.open = false;
      menu.querySelector("summary").focus();
    }
  });
  window.addEventListener("pageshow", () => {
    if (menu) menu.open = false;
  });
  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    if (menu && menu.open && !menu.contains(event.target)) menu.open = false;
    const link = event.target.closest("a[data-action]");
    if (link)
      document.dispatchEvent(
        new CustomEvent("estemita:iletisim", {
          detail: { action: link.dataset.action },
        }),
      );
  });
})();
