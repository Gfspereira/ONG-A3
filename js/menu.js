// Menu simples e responsivo

export function initMenu() {
  // Criar botão do menu mobile se não existir
  let menuToggle = document.querySelector('.menu-toggle');
  if (!menuToggle) {
    menuToggle = document.createElement('button');
    menuToggle.className = 'menu-toggle';
    menuToggle.innerHTML = '☰';
    menuToggle.style.display = 'none'; // Esconder por padrão
    
    const header = document.querySelector('header');
    if (header) {
      header.appendChild(menuToggle);
    }
  }
  
  const nav = document.querySelector('nav ul');
  
  // Toggle do menu mobile
  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('ativo');
  });
  
  // Verificar tamanho da tela
  function checkScreenSize() {
    if (window.innerWidth <= 768) {
      menuToggle.style.display = 'block';
    } else {
      menuToggle.style.display = 'none';
      nav.classList.remove('ativo');
    }
  }
  
  // Verificar no carregamento e redimensionamento
  checkScreenSize();
  window.addEventListener('resize', checkScreenSize);
}
