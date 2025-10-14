// modules/themeToggle.js
export function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const sunIcon = document.getElementById('theme-icon-sun');
    const moonIcon = document.getElementById('theme-icon-moon');
    const body = document.body;

    const applyTheme = (theme) => {
        body.className = theme; // Reemplaza clases en lugar de añadir/quitar
        localStorage.setItem('theme', theme);
        sunIcon.style.display = theme === 'light-mode' ? 'block' : 'none';
        moonIcon.style.display = theme === 'dark-mode' ? 'block' : 'none';
    };

    const savedTheme = localStorage.getItem('theme') || 'light-mode';
    applyTheme(savedTheme);

    themeToggle.addEventListener('click', () => {
        const newTheme = body.classList.contains('light-mode') ? 'dark-mode' : 'light-mode';
        applyTheme(newTheme);
    });
}