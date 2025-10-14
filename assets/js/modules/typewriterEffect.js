// modules/typewriterEffect.js - Efecto de escritura CORREGIDO

export function initTypewriter() {
    const element = document.getElementById("hero-title");
    if (!element) return;

    const phrases = [
        "Tu negocio es único",
        "Tu software también debería serlo"
    ];

    // Esperamos a que TypeIt esté disponible
    if (typeof TypeIt === 'undefined') {
        console.error('TypeIt no está cargado');
        return;
    }

    // Iniciamos el efecto inmediatamente
    new TypeIt("#hero-title", {
        speed: 80,
        waitUntilVisible: false, // CAMBIO: no esperar a ser visible
        breakLines: false,
        loop: true,
        startDelay: 500 // pequeño delay inicial
    })
    .type(phrases[0], { delay: 400 })
    .pause(2800)
    .delete(null, { delay: 600 })
    .type(phrases[1], { delay: 400 })
    .pause(2800)
    .delete(null, { delay: 600 })
    .go();
}