const menuToggle = document.getElementById("menu-toggle");
const navContainer = document.getElementById("nav-container");
const modeToggle = document.getElementById("mode-toggle");

// Mobile menu toggle
menuToggle.addEventListener("click", () => {
  navContainer.classList.toggle("active");
});

// Dark/Light mode toggle
modeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  const isLight = document.body.classList.contains("light-mode");
  modeToggle.textContent = isLight ? "light_mode" : "dark_mode";
});
