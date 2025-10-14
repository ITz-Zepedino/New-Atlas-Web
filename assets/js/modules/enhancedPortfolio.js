// modules/enhancedPortfolio.js - Mejoras del Portafolio con Filtros y Modales

export function initEnhancedPortfolio() {
    // Agregar filtros encima del portafolio
    const portafolioSection = document.getElementById('portafolio');
    if (!portafolioSection) return;

    const filtersHTML = `
        <div class="portfolio-filters">
            <button class="filter-btn active" data-filter="all">
                Todos los Proyectos
            </button>
            <button class="filter-btn" data-filter="automation">
                🤖 Automatización
            </button>
            <button class="filter-btn" data-filter="ai">
                🧠 Inteligencia Artificial
            </button>
            <button class="filter-btn" data-filter="web">
                🌐 Desarrollo Web
            </button>
            <button class="filter-btn" data-filter="integration">
                🔗 Integración
            </button>
        </div>
    `;

    const sectionHeader = portafolioSection.querySelector('.section-header');
    if (sectionHeader) {
        sectionHeader.insertAdjacentHTML('afterend', filtersHTML);
    }

    // Modal para detalles del proyecto
    const modalHTML = `
        <div class="project-modal" id="project-modal">
            <div class="modal-overlay" id="modal-overlay"></div>
            <div class="modal-content">
                <button class="modal-close" id="modal-close" aria-label="Cerrar modal">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                </button>
                <div id="modal-body"></div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Agregar atributos de filtro a proyectos existentes
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.setAttribute('data-category', 'automation,ai,integration');
        card.style.cursor = 'pointer';
        
        // Agregar botón "Ver más"
        const viewMoreBtn = document.createElement('button');
        viewMoreBtn.className = 'view-more-btn';
        viewMoreBtn.innerHTML = `
            Ver Detalles Completos
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"/>
            </svg>
        `;
        
        card.querySelector('.card-content')?.appendChild(viewMoreBtn);
        
        viewMoreBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            showProjectModal('tusdeudas');
        });
    });

    // Event listeners para filtros
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            
            // Update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Filter projects
            filterProjects(filter);
        });
    });

    function filterProjects(filter) {
        const projects = document.querySelectorAll('.project-card');
        
        projects.forEach(project => {
            const categories = project.dataset.category?.split(',') || [];
            
            if (filter === 'all' || categories.includes(filter)) {
                project.style.display = 'grid';
                project.style.animation = 'fadeIn 0.5s ease-out';
            } else {
                project.style.display = 'none';
            }
        });
    }

    function showProjectModal(projectId) {
        const modal = document.getElementById('project-modal');
        const modalBody = document.getElementById('modal-body');
        
        const projectDetails = {
            tusdeudas: {
                title: 'TusDeudas.com - Automatización Inteligente',
                company: 'TusDeudas.com',
                duration: '3 meses',
                team: '3 desarrolladores',
                challenge: 'La empresa procesaba miles de casos de deuda manualmente con un equipo de 30 personas, resultando en tiempos de respuesta lentos, errores humanos frecuentes y costos operativos insostenibles.',
                solution: `
                    <ul>
                        <li><strong>Sistema de gestión automatizado</strong> con IA para clasificación de casos</li>
                        <li><strong>Procesamiento inteligente de documentos</strong> con OCR y NLP</li>
                        <li><strong>Workflow automatizado</strong> que reduce intervención manual en 90%</li>
                        <li><strong>Dashboard analítico</strong> con métricas en tiempo real</li>
                        <li><strong>Integración con sistemas existentes</strong> mediante APIs</li>
                    </ul>
                `,
                results: [
                    { label: 'Reducción de personal', value: '90%', description: 'De 30 a 3 personas' },
                    { label: 'Ahorro anual', value: '$150K+', description: 'En costos operativos' },
                    { label: 'Tiempo de procesamiento', value: '-85%', description: 'Respuestas más rápidas' },
                    { label: 'Precisión', value: '99.2%', description: 'Menos errores' },
                    { label: 'ROI', value: '6 meses', description: 'Recuperación de inversión' },
                    { label: 'Satisfacción', value: '+45%', description: 'NPS mejorado' }
                ],
                technologies: [
                    { name: 'Python', icon: '🐍', description: 'Backend principal' },
                    { name: 'Django', icon: '🎸', description: 'Framework web' },
                    { name: 'OpenAI GPT-4', icon: '🤖', description: 'Procesamiento IA' },
                    { name: 'PostgreSQL', icon: '🐘', description: 'Base de datos' },
                    { name: 'React', icon: '⚛️', description: 'Frontend' },
                    { name: 'Docker', icon: '🐳', description: 'Containerización' },
                    { name: 'AWS', icon: '☁️', description: 'Cloud hosting' },
                    { name: 'Celery', icon: '⚡', description: 'Tareas asíncronas' }
                ],
                testimonial: {
                    text: 'New Atlas Dynamics no solo cumplió, superó todas nuestras expectativas. La solución transformó completamente nuestra operación.',
                    author: 'Carlos Mendoza',
                    position: 'CEO, TusDeudas.com'
                }
            }
        };

        const project = projectDetails[projectId];
        if (!project) return;

        modalBody.innerHTML = `
            <div class="modal-header">
                <h2>${project.title}</h2>
                <div class="project-meta">
                    <span>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        </svg>
                        ${project.duration}
                    </span>
                    <span>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"/>
                        </svg>
                        ${project.team}
                    </span>
                </div>
            </div>

            <div class="modal-section">
                <h3>🎯 El Desafío</h3>
                <p>${project.challenge}</p>
            </div>

            <div class="modal-section">
                <h3>💡 Nuestra Solución</h3>
                ${project.solution}
            </div>

            <div class="modal-section">
                <h3>📊 Resultados Medibles</h3>
                <div class="results-grid-modal">
                    ${project.results.map(result => `
                        <div class="result-item-modal">
                            <div class="result-value-modal">${result.value}</div>
                            <div class="result-label-modal">${result.label}</div>
                            <div class="result-desc-modal">${result.description}</div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="modal-section">
                <h3>🔧 Stack Tecnológico</h3>
                <div class="tech-stack-modal">
                    ${project.technologies.map(tech => `
                        <div class="tech-item-modal">
                            <span class="tech-icon-modal">${tech.icon}</span>
                            <span class="tech-name-modal">${tech.name}</span>
                            <span class="tech-desc-modal">${tech.description}</span>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="modal-section testimonial-modal">
                <blockquote>
                    "${project.testimonial.text}"
                    <footer>
                        <strong>${project.testimonial.author}</strong>
                        <span>${project.testimonial.position}</span>
                    </footer>
                </blockquote>
            </div>

            <div class="modal-cta">
                <p><strong>¿Tienes un proyecto similar?</strong></p>
                <a href="#contacto" class="cta-button" onclick="document.getElementById('project-modal').classList.remove('open')">
                    Hablemos de tu Proyecto
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"/>
                    </svg>
                </a>
            </div>
        `;

        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    // Close modal
    const closeModal = () => {
        document.getElementById('project-modal')?.classList.remove('open');
        document.body.style.overflow = '';
    };

    document.getElementById('modal-close')?.addEventListener('click', closeModal);
    document.getElementById('modal-overlay')?.addEventListener('click', closeModal);

    // ESC key to close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    console.log('✅ Portafolio mejorado con filtros y modales');
}
