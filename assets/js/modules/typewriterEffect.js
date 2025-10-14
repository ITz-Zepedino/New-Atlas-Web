// modules/typewriterEffect.js
export function initTypewriter() {
    new TypeIt("#hero-title", {
        speed: 75,
        loop: true,
        waitUntilVisible: true,
        breakLines: false,
    })
    .type("Tu negocio es único", { delay: 1000 })
    .pause(2000)
    .type(", tu software también debería serlo.")
    .pause(3000)
    .delete()
    .go();
}