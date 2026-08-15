// Datos de proyectos - Actualizado sin "Landing Page"
const proyectos = [
  {
    titulo: "Sistema de Inventario",
    tech: "HTML, CSS, JS",
    desc: "CRUD básico con LocalStorage para gestión de productos",
    imagen: "assets/proyecto-1.png"
  },
  {
    titulo: "Clon de Calculadora",
    tech: "JavaScript puro",
    desc: "Operaciones matemáticas con interfaz moderna y responsive",
    imagen: "assets/proyecto-2.png"
  },
  {
    titulo: "Dashboard de Clima",
    tech: "Fetch API + OpenWeather",
    desc: "Consulta el clima en tiempo real con API REST pública",
    imagen: "assets/proyecto-3.png"
  }
  // El proyecto "Landing Page" ha sido eliminado
];

// Renderizar proyectos
function renderizarProyectos() {
  const contenedor = document.querySelector('.grid-proyectos');
  if (!contenedor) return;

  contenedor.innerHTML = proyectos.map(proyecto => `
    <article class="card-proyecto">
      <img src="${proyecto.imagen}" alt="${proyecto.titulo}" loading="lazy">
      <div class="contenido">
        <h3>${proyecto.titulo}</h3>
        <span class="tech">${proyecto.tech}</span>
        <p>${proyecto.desc}</p>
      </div>
    </article>
  `).join('');
}

// Scroll suave para navegación
document.querySelectorAll('nav a').forEach(enlace => {
  enlace.addEventListener('click', (e) => {
    e.preventDefault();
    const destino = document.querySelector(enlace.getAttribute('href'));
    if (destino) {
      destino.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Botón "Ver más" - scroll a proyectos
document.getElementById('btn-ver-mas')?.addEventListener('click', () => {
  document.getElementById('proyectos')?.scrollIntoView({ 
    behavior: 'smooth',
    block: 'start'
  });
});

// Manejo del formulario de contacto
document.getElementById('form-contacto')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.target;
  const nombre = form.querySelector('input[type="text"]').value;
  
  // Simular envío
  const btn = form.querySelector('button');
  const originalText = btn.innerHTML;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
  btn.disabled = true;
  
  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-check"></i> ¡Mensaje enviado!';
    btn.style.background = '#28a745';
    
    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.style.background = '';
      btn.disabled = false;
      form.reset();
    }, 2000);
  }, 1500);
});

// Inicialización
document.addEventListener('DOMContentLoaded', renderizarProyectos);