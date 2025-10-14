// main.js - Punto de entrada modular CORREGIDO
import { initSmartHeader } from './modules/smartHeader.js';
import { initThemeToggle } from './modules/themeToggle.js';
import { initPortfolio } from './modules/portfolio.js';
import { initTypewriter } from './modules/typewriterEffect.js';
import { initScrollAnimations } from './modules/scrollAnimations.js';
import { initTimeline } from './modules/timeline.js';
import { initSmoothScroll } from './modules/smoothScroll.js';
import { initFloatingContact } from './modules/floatingContact.js';
import { initFAQ } from './modules/faq.js';

document.addEventListener('DOMContentLoaded', () => {
    console.log("🚀 New Atlas Dynamics - Sitio cargado exitosamente");
    
    // Inicializaciones críticas (inmediatas)
    initSmartHeader();
    initThemeToggle();
    initSmoothScroll();
    initPortfolio();
    initFloatingContact();
    initFAQ();
    
    // Timeline debe inicializarse antes de las animaciones
    initTimeline();
    
    // Pequeño delay para asegurar que el DOM esté listo
    setTimeout(() => {
        initScrollAnimations();
    }, 100);
    
    // Typewriter se inicia después de todo lo demás
    // Esperamos a que TypeIt esté completamente cargado
    if (typeof TypeIt !== 'undefined') {
        initTypewriter();
    } else {
        // Si no está cargado, esperamos un poco más
        setTimeout(() => {
            if (typeof TypeIt !== 'undefined') {
                initTypewriter();
            } else {
                console.error('TypeIt no se cargó correctamente');
            }
        }, 500);
    }
    
    // Log de rendimiento en desarrollo
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        window.addEventListener('load', () => {
            const perfData = performance.getEntriesByType('navigation')[0];
            console.log('📊 Métricas de rendimiento:', {
                'DOM Content Loaded': `${perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart}ms`,
                'Load Complete': `${perfData.loadEventEnd - perfData.loadEventStart}ms`,
                'Total Time': `${perfData.loadEventEnd}ms`
            });
        });
    }
});