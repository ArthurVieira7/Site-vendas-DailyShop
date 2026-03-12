// script.js
document.addEventListener('DOMContentLoaded', function () {
  // NÚMERO DE WHATSAPP (SUBSTITUA PELO SEU)
  const whatsappNumber = '5511999999999'; // Exemplo: 55 11 99999-9999

  // Função para abrir WhatsApp
  function openWhatsApp(message) {
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${whatsappNumber}?text=${encoded}`, '_blank');
  }

  // NAVEGAÇÃO SUAVE
  document.querySelectorAll('nav a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });
});