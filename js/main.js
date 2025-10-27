// Arquivo: js/main.js

// Pega o botão hambúrguer pelo ID
const hamburgerBtn = document.getElementById('hamburger-btn');

// Pega o menu principal pelo ID
const mainNav = document.getElementById('main-nav');

// Adiciona um "ouvidor" de clique no botão
hamburgerBtn.addEventListener('click', () => {
  // Adiciona ou remove a classe 'is-active' no menu
  mainNav.classList.toggle('is-active');
});