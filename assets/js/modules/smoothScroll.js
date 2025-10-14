// modules/smoothScroll.js - Navegación suave mejorada

export function initSmoothScroll() {
    // Seleccionar todos los enlaces internos
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // Ignorar enlaces vacíos
            if (href === '#') return;
            
            e.preventDefault();
            
            const targetId = href.substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                // Calcular offset para el header fijo
                const headerHeight = document.querySelector('.main-header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Actualizar URL sin saltar
                history.pushState(null, null, href);
            }
        });
    });
    
    // Highlight del enlace activo en la navegación
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '-100px 0px -66% 0px'
    };
    
    const observerCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                // Remover clase activa de todos los enlaces
                document.querySelectorAll('.main-nav a').forEach(link => {
                    link.classList.remove('active');
                });
                
                // Añadir clase activa al enlace correspondiente
                const activeLink = document.querySelector(`.main-nav a[href="#${id}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    };
    
    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    // Observar todas las secciones
    document.querySelectorAll('section[id]').forEach(section => {
        observer.observe(section);
    });
}

// CSS adicional necesario (añadir a components.css):
/*
.main-nav a.active {
    color: var(--accent-color);
}

.main-nav a.active::after {
    width: 100%;
}
*/