const sections = document.querySelectorAll(".section");
const links = document.querySelectorAll("nav ul li a");
let current = 0;

// Função para trocar seção
function showSection(index) {
  sections.forEach((sec, i) => {
    sec.classList.remove("active");
    if (i === index) sec.classList.add("active");
  });
  current = index;
}

// Clicar no menu
links.forEach((link, index) => {
  link.addEventListener("click", () => {
    showSection(index);
  });
});

// Scroll do mouse (subir/descer páginas)
window.addEventListener("wheel", (e) => {
  if (e.deltaY > 0) {
    if (current < sections.length - 1) showSection(current + 1);
  } else {
    if (current > 0) showSection(current - 1);
  }
});
