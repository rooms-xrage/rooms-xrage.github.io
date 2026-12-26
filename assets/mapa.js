// Al pulsar un bar del mapa se muestran su mesa y su descripción.
const sala = document.querySelector('.sala');
const botones = document.querySelectorAll('.mapa button');
botones.forEach(boton => boton.addEventListener('click', () => {
  botones.forEach(b => b.setAttribute('aria-pressed', String(b === boton)));
  const imagen = sala.querySelector('img');
  imagen.src = boton.dataset.mesa;
  imagen.alt = boton.dataset.alt;
  sala.querySelector('h3').textContent = boton.dataset.nombre;
  sala.querySelector('p').textContent = boton.dataset.texto;
}));
