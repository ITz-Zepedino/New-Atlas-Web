// modules/testimonialsCarousel.js - Sistema de Testimonios Dinámico

export function initTestimonialsCarousel() {
    const testimonialsHTML = `
        <section id="testimonials" class="testimonials-section">
            <div class="section-header">
                <h2>Lo Que Dicen Nuestros Clientes</h2>
                <p>Resultados reales de empresas que transformaron su operación</p>
            </div>
            
            <div class="testimonials-container">
                <button class="testimonial-nav prev" id="testimonial-prev" aria-label="Testimonio anterior">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5"/>
                    </svg>
                </button>
                
                <div class="testimonials-track" id="testimonials-track">
                    <!-- Testimonios se generan dinámicamente -->
                </div>
                
                <button class="testimonial-nav next" id="testimonial-next" aria-label="Siguiente testimonio">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5"/>
                    </svg>
                </button>
                
                <div class="testimonial-dots" id="testimonial-dots"></div>
            </div>
        </section>
    `;

    // Insertar después del portafolio
    const portafolioSection = document.getElementById('portafolio');
    if (portafolioSection) {
        portafolioSection.insertAdjacentHTML('afterend', testimonialsHTML);
    }

    const testimonials = [
        {
            name: "Carlos Mendoza",
            position: "CEO",
            company: "TusDeudas.com",
            image: "👨‍💼",
            rating: 5,
            text: "La solución que desarrolló New Atlas Dynamics cambió completamente nuestra operación. Pasamos de necesitar 30 personas a solo 3, ahorrando más de $150,000 USD anuales. El ROI se recuperó en menos de 6 meses.",
            highlight: "Ahorro de 90% en personal"
        },
        {
            name: "María Fernández",
            position: "Directora de Operaciones",
            company: "Logistics Pro",
            image: "👩‍💼",
            rating: 5,
            text: "Automatizaron nuestro proceso de gestión de inventario y ahora todo fluye sin intervención manual. El sistema de IA predice perfectamente nuestras necesidades de stock.",
            highlight: "100% automatización de inventario"
        },
        {
            name: "Roberto Silva",
            position: "Gerente General",
            company: "Healthcare Solutions",
            image: "👨‍⚕️",
            rating: 5,
            text: "El chatbot con IA que desarrollaron atiende el 80% de las consultas de nuestros pacientes automáticamente. Nuestro equipo puede enfocarse en casos complejos.",
            highlight: "80% de consultas automatizadas"
        },
        {
            name: "Ana García",
            position: "Founder & CEO",
            company: "EduTech Innovators",
            image: "👩‍🎓",
            rating: 5,
            text: "Profesionales excepcionales. No solo entregaron el software que necesitábamos, sino que propusieron mejoras que ni siquiera habíamos considerado. El resultado superó nuestras expectativas.",
            highlight: "Resultados superiores a lo esperado"
        }
    ];

    const track = document.getElementById('testimonials-track');
    const dotsContainer = document.getElementById('testimonial-dots');
    let currentIndex = 0;

    // Generar testimonios
    testimonials.forEach((testimonial, index) => {
        const stars = '⭐'.repeat(testimonial.rating);
        
        const testimonialCard = document.createElement('div');
        testimonialCard.className = 'testimonial-card';
        testimonialCard.innerHTML = `
            <div class="testimonial-header">
                <div class="testimonial-avatar">${testimonial.image}</div>
                <div class="testimonial-info">
                    <h4>${testimonial.name}</h4>
                    <p class="testimonial-position">${testimonial.position}</p>
                    <p class="testimonial-company">${testimonial.company}</p>
                </div>
            </div>
            <div class="testimonial-rating">${stars}</div>
            <blockquote class="testimonial-text">"${testimonial.text}"</blockquote>
            <div class="testimonial-highlight">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                ${testimonial.highlight}
            </div>
        `;
        track.appendChild(testimonialCard);

        // Crear dot
        const dot = document.createElement('button');
        dot.className = 'testimonial-dot';
        if (index === 0) dot.classList.add('active');
        dot.setAttribute('aria-label', `Ver testimonio ${index + 1}`);
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    // Navegación
    document.getElementById('testimonial-prev')?.addEventListener('click', prevSlide);
    document.getElementById('testimonial-next')?.addEventListener('click', nextSlide);

    function goToSlide(index) {
        currentIndex = index;
        updateCarousel();
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
        updateCarousel();
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % testimonials.length;
        updateCarousel();
    }

    function updateCarousel() {
        const cards = track.querySelectorAll('.testimonial-card');
        const dots = dotsContainer.querySelectorAll('.testimonial-dot');
        
        cards.forEach((card, index) => {
            card.style.transform = `translateX(${(index - currentIndex) * 100}%)`;
            card.style.opacity = index === currentIndex ? '1' : '0.3';
        });

        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }

    // Auto-play
    let autoplayInterval = setInterval(nextSlide, 5000);

    // Pausar auto-play en hover
    track?.addEventListener('mouseenter', () => {
        clearInterval(autoplayInterval);
    });

    track?.addEventListener('mouseleave', () => {
        autoplayInterval = setInterval(nextSlide, 5000);
    });

    // Swipe support para mobile
    let touchStartX = 0;
    let touchEndX = 0;

    track?.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    track?.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        if (touchEndX < touchStartX - 50) nextSlide();
        if (touchEndX > touchStartX + 50) prevSlide();
    }

    updateCarousel();
    console.log('✅ Sistema de testimonios inicializado');
}
