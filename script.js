// Sélection des éléments
const hamburger = document.querySelector(".humburger");
const barsIcon = document.querySelector(".fa-bars");
const xIcon = document.querySelector(".fa-xmark");
const navbar = document.querySelector(".navbar");

// Écoute du clic sur le hamburger
hamburger.addEventListener("click", () => {
  // Toggle la navbar
  navbar.classList.toggle("active");

  // Toggle l'icône active
  barsIcon.classList.toggle("active");
  xIcon.classList.toggle("active");
});