// modules/floatingContact.js
export function initFloatingContact() {
    const toggle = document.getElementById('contact-widget-toggle');
    const options = document.getElementById('contact-options');
    
    if (!toggle || !options) return;
    
    let isOpen = false;
    
    toggle.addEventListener('click', () => {
        isOpen = !isOpen;
        options.classList.toggle('show', isOpen);
        toggle.classList.toggle('active', isOpen);
    });
    
    // Cerrar al hacer clic fuera
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.floating-contact')) {
            isOpen = false;
            options.classList.remove('show');
            toggle.classList.remove('active');
        }
    });
}
