const menuToggle = document.querySelector(".menu-toggle");
const primaryMenu = document.querySelector("#primary-menu");
const currentYear = document.querySelector("#current-year");

if (menuToggle && primaryMenu) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.querySelector(".menu-toggle-label").textContent = isExpanded
      ? "Menyunu aç"
      : "Menyunu bağla";
    primaryMenu.classList.toggle("is-open", !isExpanded);
  });
}

if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}
