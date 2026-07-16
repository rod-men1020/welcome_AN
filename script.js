// Botón de bienvenida: muestra un mensaje y lleva a la sección de bloques
const botonInicio = document.getElementById('boton-inicio');
const mensajeInicio = document.getElementById('mensaje-inicio');

botonInicio.addEventListener('click', function () {
  mensajeInicio.textContent = '¡Vamos a verlo! Desplázate hacia abajo 👇';
  document.getElementById('bloques').scrollIntoView({ behavior: 'smooth' });
});

// Tarjetas de bloques: al hacer clic, se expande el detalle
const tarjetas = document.querySelectorAll('.tarjeta');

tarjetas.forEach(function (tarjeta) {
  // Creamos el párrafo de detalle a partir del atributo data-detalle
  const detalle = document.createElement('p');
  detalle.classList.add('detalle');
  detalle.textContent = tarjeta.getAttribute('data-detalle');
  tarjeta.appendChild(detalle);

  tarjeta.addEventListener('click', function () {
    tarjeta.classList.toggle('activa');
  });
});
