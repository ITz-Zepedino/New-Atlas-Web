// assets/js/modules/timeline.js - CORREGIDO

// Importamos los datos de la metodología
import { methodologySteps } from './methodologyData.js';

/**
 * Función que crea y renderiza el HTML de la línea de tiempo.
 */
function renderTimeline() {
    const timelineContainer = document.querySelector('.timeline');
    if (!timelineContainer) return;

    // Convertimos cada objeto de datos en un bloque de HTML
    const timelineHTML = methodologySteps.map(step => `
        <div class="timeline-item">
            <div class="timeline-content">
                <div class="service-card">
                    <div class="service-icon">
                        ${step.iconSVG}
                    </div>
                    <h3>${step.title}</h3>
                    <p>${step.description}</p>
                </div>
            </div>
        </div>
    `).join('');

    // Inyectamos el HTML generado en el contenedor
    timelineContainer.innerHTML = timelineHTML;
}

/**
 * Función que inicializa la animación de scroll.
 */
function initTimelineAnimation() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // Si el elemento está en la pantalla, añade la clase.
            if (entry.isIntersecting) {
                // Pequeño delay para mejorar la animación
                setTimeout(() => {
                    entry.target.classList.add('is-visible');
                }, 100);
            } 
            // Si no está en la pantalla, quita la clase.
            else {
                entry.target.classList.remove('is-visible');
            }
        });
    }, {
        threshold: 0.2, // 20% del elemento visible
        rootMargin: '0px 0px -80px 0px' // Activar un poco antes de que sea completamente visible
    });

    // Usar un pequeño delay antes de observar para asegurar que el DOM esté listo
    setTimeout(() => {
        const timelineItems = document.querySelectorAll('.timeline-item');
        timelineItems.forEach(item => {
            observer.observe(item);
        });
    }, 100);
}

/**
 * Función principal que se exporta y se llama desde main.js
 */
export function initTimeline() {
    renderTimeline();
    // Esperamos un momento después de renderizar para iniciar las animaciones
    requestAnimationFrame(() => {
        initTimelineAnimation();
    });
}