// main.js
import { initSmartHeader } from './modules/smartHeader.js';
import { initThemeToggle } from './modules/themeToggle.js';
import { initPortfolio } from './modules/portfolio.js';
import { initTypewriter } from './modules/typewriterEffect.js';
import { initScrollAnimations } from './modules/scrollAnimations.js';
import { initTimeline } from './modules/timeline.js';

document.addEventListener('DOMContentLoaded', () => {
    console.log("Sitio modular cargado. 🚀");
    
    initSmartHeader();
    initThemeToggle();
    initPortfolio();
    initTypewriter();
    initScrollAnimations();
    initTimeline();
});