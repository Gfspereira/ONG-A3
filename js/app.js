import { templates } from "./templates.js";
import { initFormValidation } from "./formValidation.js";
import { initMasks } from "./mascaras.js";

// Função que carrega o template com base na hash
function carregarPagina(hash) {
  const main = document.querySelector("main");
  const pagina = hash.replace("#", "") || "home";
  
  // Renderiza o template correspondente
  if (templates[pagina]) {
    main.innerHTML = templates[pagina]();
    
    // Atualiza menu ativo
    updateActiveMenu(pagina);
    
    // Inicializa componentes da página
    if (pagina === 'cadastro') {
      initFormValidation();
      initMasks();
    }
  } else {
    main.innerHTML = templates.home();
    updateActiveMenu('home');
  }
}

// Atualiza o menu ativo
function updateActiveMenu(pagina) {
  const menuItems = document.querySelectorAll("nav ul li a");
  menuItems.forEach(item => {
    item.classList.remove("active");
    if (item.getAttribute("href") === `#${pagina}`) {
      item.classList.add("active");
    }
  });
}

// Função para navegação programática
window.navigateTo = function(page) {
  window.location.hash = `#${page}`;
};

// Quando a página é carregada
window.addEventListener("DOMContentLoaded", () => {
  carregarPagina(location.hash);
});

// Quando o hash muda
window.addEventListener("hashchange", () => {
  carregarPagina(location.hash);
});
