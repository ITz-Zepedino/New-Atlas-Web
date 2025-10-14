// modules/smartHeader.js
export function initSmartHeader() {
    const header = document.querySelector('.main-header');
    if (!header) return;

    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        if (currentScrollY <= 100) {
            header.classList.remove('main-header--hidden');
            return;
        }
        if (currentScrollY > lastScrollY) {
            header.classList.add('main-header--hidden');
        } else {
            header.classList.remove('main-header--hidden');
        }
        lastScrollY = currentScrollY;
    });
}