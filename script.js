document.addEventListener('DOMContentLoaded', () => {
  const boton = document.getElementById('entrarBtn');
  const input = document.getElementById('nombre');
  boton.addEventListener('click', iniciarSesion);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') iniciarSesion();
  });
});

function iniciarSesion() {
  const nombre = document.getElementById('nombre').value.trim().toLowerCase();
  const login = document.getElementById('login');
  const main = document.getElementById('main');

  if (nombre === 'xodo') {
    login.classList.add('ocultar');
    setTimeout(() => {
      login.style.display = 'none';
      main.style.display = 'flex';
      main.classList.add('aparecer');
      window.scrollTo(0, 0);
    }, 600);
  } else if (nombre === '') {
    alert('Por favor escribe tu nombre 💖');
  } else {
    alert('Nombre incorrecto 💔');
  }
}



