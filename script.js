// Año del footer
document.getElementById('year').textContent = new Date().getFullYear(); //para que se actualice el año del footer

// Menú hamburguesa accesible
const navToggle = document.getElementById('navToggle');
const navMenu   = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

document.addEventListener('click', (e) => {
  if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
    navMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
});

// Cerrar menú al hacer click en un enlace (móvil)
document.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Resaltar link activo según el scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__link');

function onScroll() {
  let current = '';
  const scrollY = window.scrollY + 120; // margen para header

  sections.forEach(sec => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    if (scrollY >= top && scrollY < top + height) {
      current = '#' + sec.getAttribute('id');
    }
  });

  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === current);
  });
}
window.addEventListener('scroll', onScroll);

// Validación simple del formulario
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nombre   = form.nombre;
    const email    = form.email;
    const telefono = form.telefono;
    const mensaje  = form.mensaje;

    let ok = true;

    // Limpiar errores
    form.querySelectorAll('.error').forEach(s => s.textContent = '');

    if (!nombre.value.trim()) {
      nombre.nextElementSibling.textContent = 'Por favor ingresa tu nombre.';
      ok = false;
    }

    if (!email.validity.valid) {
      email.nextElementSibling.textContent = 'Ingresa un correo válido.';
      ok = false;
    }

    if (!mensaje.value.trim()) {
      mensaje.nextElementSibling.textContent = 'Cuéntanos sobre tu proyecto.';
      ok = false;
    }

    if (ok) {
      form.querySelector('.form__ok').textContent = '¡Gracias! Te contactaremos pronto.';
      form.reset();
    }
  });
}
