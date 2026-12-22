// Selecciona aleatoriamente un número de WhatsApp al hacer clic.
document.addEventListener('click', function (event) {
  const link = event.target.closest('a[data-wa-numbers]');
  if (!link) return;

  const numbers = (link.dataset.waNumbers || '').split(',').filter(Boolean);
  if (!numbers.length) return;

  const number = numbers[Math.floor(Math.random() * numbers.length)];
  const message = link.dataset.waText || 'Hola, vengo de la web. Quiero hacer una consulta.';
  link.href = 'https://wa.me/' + number + '?text=' + encodeURIComponent(message);
});
