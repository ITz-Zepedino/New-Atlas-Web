// assets/js/modules/timeline.js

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
                entry.target.classList.add('is-visible');
            } 
            // Si no está en la pantalla, quita la clase.
            else {
                entry.target.classList.remove('is-visible');
            }
        });
    }, {
        threshold: 0.1
    });

    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        observer.observe(item);
    });
}

/**
 * Función principal que se exporta y se llama desde main.js
 */
export function initTimeline() {
    renderTimeline();
    initTimelineAnimation();
}