// main.js - Punto de entrada modular mejorado
import { initSmartHeader } from './modules/smartHeader.js';
import { initThemeToggle } from './modules/themeToggle.js';
import { initPortfolio } from './modules/portfolio.js';
import { initTypewriter } from './modules/typewriterEffect.js';
import { initScrollAnimations } from './modules/scrollAnimations.js';
import { initTimeline } from './modules/timeline.js';
import { initSmoothScroll } from './modules/smoothScroll.js';

// Performance: Usar requestIdleCallback para inicializaciones no críticas
const initWithIdleCallback = (callback) => {
    if ('requestIdleCallback' in window) {
        requestIdleCallback(callback);
    } else {
        setTimeout(callback, 1);
    }
};

document.addEventListener('DOMContentLoaded', () => {
    console.log("🚀 New Atlas Dynamics - Sitio cargado exitosamente");
    
    // Inicializaciones críticas (inmediatas)
    initSmartHeader();
    initThemeToggle();
    initSmoothScroll();
    
    // Inicializaciones no críticas (diferidas)
    initWithIdleCallback(() => {
        initPortfolio();
        initTypewriter();
        initScrollAnimations();
        initTimeline();
    });
    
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