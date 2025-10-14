// modules/typewriterEffect.js - Efecto de escritura mejorado

export function initTypewriter() {
    const element = document.getElementById("hero-title");
    if (!element) return;

    const phrases = [
        "Tu negocio es único",
        "Tu software también debería serlo",
        "Construimos soluciones a medida",
        "Transformamos ideas en código",
        "Innovación que impulsa resultados"
    ];

    new TypeIt("#hero-title", {
        speed: 60,
        waitUntilVisible: true,
        breakLines: false,
        loop: true,
    })
    .type(phrases[0], { delay: 800 })
    .pause(2500)
    .delete(null, { delay: 500 })
    .type(phrases[1], { delay: 800 })
    .pause(2500)
    .delete(null, { delay: 500 })
    .type(phrases[2], { delay: 800 })
    .pause(2500)
    .delete(null, { delay: 500 })
    .type(phrases[3], { delay: 800 })
    .pause(2500)
    .delete(null, { delay: 500 })
    .type(phrases[4], { delay: 800 })
    .pause(2500)
    .delete(null, { delay: 500 })
    .go();
}