const menuToggle = document.querySelector(".menu-toggle");
const primaryMenu = document.querySelector("#primary-menu");
const currentYear = document.querySelector("#current-year");
const welcomeTitle = document.querySelector(".welcome-title");
const fireworks = document.querySelector(".fireworks");
const welcomeDescription = document.querySelector("[data-word-reveal]");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (menuToggle && primaryMenu) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.querySelector(".menu-toggle-label").textContent = isExpanded
      ? "Open menu"
      : "Close menu";
    primaryMenu.classList.toggle("is-open", !isExpanded);
  });
}

if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}

if (
  !prefersReducedMotion
  && "IntersectionObserver" in window
  && welcomeTitle
  && fireworks
  && welcomeDescription
) {
  const words = welcomeDescription.textContent.trim().split(/\s+/);
  const wordFragment = document.createDocumentFragment();

  words.forEach((word, index) => {
    const wordElement = document.createElement("span");
    wordElement.className = "reveal-word";
    wordElement.textContent = word;
    wordElement.style.animationDelay = `${index * 55}ms`;
    wordFragment.append(wordElement);

    if (index < words.length - 1) {
      wordFragment.append(" ");
    }
  });

  welcomeDescription.textContent = "";
  welcomeDescription.append(wordFragment);
  welcomeTitle.classList.add("is-armed");

  const titleObserver = new IntersectionObserver((entries, observer) => {
    if (!entries[0].isIntersecting) {
      return;
    }

    welcomeTitle.classList.add("is-animated");

    const colors = ["#c9f36a", "#f28a62", "#7bb7e5", "#c58ae8", "#f2cb57"];
    const particleCount = 24;
    const angleOffset = Math.random() * 15;

    for (let index = 0; index < particleCount; index += 1) {
      const particle = document.createElement("span");
      const angle = angleOffset + (360 / particleCount) * index + (Math.random() * 12 - 6);
      const distance = 70 + Math.random() * 85;
      const size = 4 + Math.random() * 4;

      particle.className = "firework-particle";
      particle.style.setProperty("--angle", `${angle}deg`);
      particle.style.setProperty("--distance", `${distance}px`);
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.backgroundColor = colors[index % colors.length];
      particle.style.animationDelay = `${Math.random() * 100}ms`;
      particle.addEventListener("animationend", () => particle.remove(), { once: true });
      fireworks.append(particle);
    }

    observer.unobserve(welcomeTitle);
  }, { threshold: 0.35 });

  const descriptionObserver = new IntersectionObserver((entries, observer) => {
    if (!entries[0].isIntersecting) {
      return;
    }

    welcomeDescription.classList.add("is-revealed");
    observer.unobserve(welcomeDescription);
  }, { threshold: 0.4 });

  titleObserver.observe(welcomeTitle);
  descriptionObserver.observe(welcomeDescription);
}
