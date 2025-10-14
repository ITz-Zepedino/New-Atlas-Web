// modules/portfolio.js
const proyectos = [
    {
        cliente: "TusDeudas.com",
        logo: "assets/images/portfolio/logo-tusdeudas.png",
        descripcion: "Sistema para la automatización de la gestión de deudas, optimizando el flujo de trabajo y la comunicación con clientes.",
        imagen: "assets/images/portfolio/mockup-tusdeudas.png",
        tecnologias: ["Python", "Django", "JavaScript", "HTML5"]
    }
];

export function initPortfolio() {
    const portfolioGrid = document.querySelector('.portfolio-grid');
    if (!portfolioGrid) return;

    proyectos.forEach(proyecto => {
        const techTags = proyecto.tecnologias.map(tech => `<span class="tech-tag">${tech}</span>`).join('');
        const projectCardHTML = `
            <div class="project-card">
                <div class="card-content">
                    <img src="${proyecto.logo}" alt="Logo de ${proyecto.cliente}" class="project-logo">
                    <p>${proyecto.descripcion}</p>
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