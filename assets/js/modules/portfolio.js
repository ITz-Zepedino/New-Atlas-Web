// modules/portfolio.js
const proyectos = [
    {
        cliente: "TusDeudas.com",
        logo: "assets/images/portfolio/Logo-TusDeudas.png",
        descripcion: "Transformamos un proceso manual saturado que requería 30 personas en una solución automatizada que opera eficientemente con solo 3 personas. Ahorro de cientos de horas mensuales mediante automatización inteligente de gestión de deudas.",
        imagen: "assets/images/Imagen Tus deudas.webp",
        tecnologias: ["Python", "Django", "IA", "Automatización"],
        impacto: {
            reduccionPersonal: "90%",
            personasAntes: "30",
            personasDespues: "3",
            ahorroHoras: "Cientos/mes"
        }
    }
];

export function initPortfolio() {
    const portfolioGrid = document.querySelector('.portfolio-grid');
    if (!portfolioGrid) return;

    proyectos.forEach(proyecto => {
        const techTags = proyecto.tecnologias.map(tech => `<span class="tech-tag">${tech}</span>`).join('');
        
        const impactoHTML = proyecto.impacto ? `
            <div class="impact-metrics">
                <div class="metric-item">
                    <div class="metric-value">${proyecto.impacto.reduccionPersonal}</div>
                    <div class="metric-label">Reducción de personal</div>
                </div>
                <div class="metric-item">
                    <div class="metric-comparison">
                        <span class="before">${proyecto.impacto.personasAntes} personas</span>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" style="width: 20px; height: 20px;">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                        <span class="after">${proyecto.impacto.personasDespues} personas</span>
                    </div>
                </div>
                <div class="metric-item">
                    <div class="metric-value">${proyecto.impacto.ahorroHoras}</div>
                    <div class="metric-label">Ahorro de horas</div>
                </div>
            </div>
        ` : '';
        
        const projectCardHTML = `
            <div class="project-card">
                <div class="card-content">
                    <img src="${proyecto.logo}" alt="Logo de ${proyecto.cliente}" class="project-logo">
                    <p>${proyecto.descripcion}</p>
                    ${impactoHTML}
                    <div class="tech-tags">${techTags}</div>
                </div>
                <div class="card-image">
                    <img src="${proyecto.imagen}" alt="Mockup del proyecto ${proyecto.cliente}" class="project-mockup">
                </div>
            </div>
        `;
        portfolioGrid.innerHTML += projectCardHTML;
    });
}