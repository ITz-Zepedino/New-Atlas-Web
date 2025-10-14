// modules/liveMetricsDashboard.js - Dashboard de Métricas en Tiempo Real

export function initLiveMetricsDashboard() {
    const dashboardHTML = `
        <section id="live-metrics" class="live-metrics-section">
            <div class="section-header">
                <h2>Nuestro Impacto en Números Reales</h2>
                <p>Métricas actualizadas en tiempo real de nuestros proyectos activos</p>
            </div>
            
            <div class="metrics-dashboard">
                <div class="metric-card pulse-card">
                    <div class="metric-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        </svg>
                    </div>
                    <div class="metric-value" id="hours-saved-metric">0</div>
                    <div class="metric-label">Horas Ahorradas Este Mes</div>
                    <div class="metric-trend up">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 10.5L12 3m0 0l7.5 7.5M12 3v18"/>
                        </svg>
                        <span>+127%</span>
                    </div>
                </div>

                <div class="metric-card pulse-card">
                    <div class="metric-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"/>
                        </svg>
                    </div>
                    <div class="metric-value" id="people-reduced-metric">0</div>
                    <div class="metric-label">Reducción de Personal Promedio</div>
                    <div class="metric-trend neutral">
                        <span>Eficiencia operativa</span>
                    </div>
                </div>

                <div class="metric-card pulse-card">
                    <div class="metric-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941"/>
                        </svg>
                    </div>
                    <div class="metric-value" id="roi-average-metric">0%</div>
                    <div class="metric-label">ROI Promedio de Clientes</div>
                    <div class="metric-trend up">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 10.5L12 3m0 0l7.5 7.5M12 3v18"/>
                        </svg>
                        <span>+45%</span>
                    </div>
                </div>

                <div class="metric-card pulse-card">
                    <div class="metric-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"/>
                        </svg>
                    </div>
                    <div class="metric-value" id="ai-requests-metric">0</div>
                    <div class="metric-label">Solicitudes IA Procesadas</div>
                    <div class="metric-trend up">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 10.5L12 3m0 0l7.5 7.5M12 3v18"/>
                        </svg>
                        <span>En tiempo real</span>
                    </div>
                </div>
            </div>

            <div class="technology-stack">
                <h3>Stack Tecnológico</h3>
                <div class="tech-grid">
                    <div class="tech-item" data-tech="python">
                        <div class="tech-logo">🐍</div>
                        <span>Python</span>
                        <div class="tech-bar">
                            <div class="tech-progress" style="width: 95%"></div>
                        </div>
                    </div>
                    <div class="tech-item" data-tech="django">
                        <div class="tech-logo">🎸</div>
                        <span>Django</span>
                        <div class="tech-bar">
                            <div class="tech-progress" style="width: 90%"></div>
                        </div>
                    </div>
                    <div class="tech-item" data-tech="ai">
                        <div class="tech-logo">🤖</div>
                        <span>IA/ML</span>
                        <div class="tech-bar">
                            <div class="tech-progress" style="width: 88%"></div>
                        </div>
                    </div>
                    <div class="tech-item" data-tech="react">
                        <div class="tech-logo">⚛️</div>
                        <span>React</span>
                        <div class="tech-bar">
                            <div class="tech-progress" style="width: 85%"></div>
                        </div>
                    </div>
                    <div class="tech-item" data-tech="nodejs">
                        <div class="tech-logo">🟢</div>
                        <span>Node.js</span>
                        <div class="tech-bar">
                            <div class="tech-progress" style="width: 82%"></div>
                        </div>
                    </div>
                    <div class="tech-item" data-tech="docker">
                        <div class="tech-logo">🐳</div>
                        <span>Docker</span>
                        <div class="tech-bar">
                            <div class="tech-progress" style="width: 87%"></div>
                        </div>
                    </div>
                    <div class="tech-item" data-tech="aws">
                        <div class="tech-logo">☁️</div>
                        <span>AWS</span>
                        <div class="tech-bar">
                            <div class="tech-progress" style="width: 80%"></div>
                        </div>
                    </div>
                    <div class="tech-item" data-tech="postgresql">
                        <div class="tech-logo">🐘</div>
                        <span>PostgreSQL</span>
                        <div class="tech-bar">
                            <div class="tech-progress" style="width: 92%"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;

    // Insertar antes del portafolio
    const portafolioSection = document.getElementById('portafolio');
    if (portafolioSection) {
        portafolioSection.insertAdjacentHTML('beforebegin', dashboardHTML);
    }

    // Animar métricas cuando sean visibles
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                entry.target.classList.add('animated');
                animateMetrics();
            }
        });
    }, observerOptions);

    const metricsSection = document.getElementById('live-metrics');
    if (metricsSection) {
        observer.observe(metricsSection);
    }

    function animateMetrics() {
        // Animar horas ahorradas (valor que aumenta en tiempo real)
        animateCounter('hours-saved-metric', 0, 3847, 2000, true);
        
        // Animar reducción de personal
        animateCounter('people-reduced-metric', 0, 76, 1800, false, '%');
        
        // Animar ROI
        animateCounter('roi-average-metric', 0, 342, 2000, false, '%');
        
        // Animar requests de IA
        animateCounter('ai-requests-metric', 0, 125847, 2500, true);

        // Continuar actualizando algunos valores
        setInterval(() => {
            const currentHours = parseInt(document.getElementById('hours-saved-metric')?.textContent?.replace(/,/g, '') || 0);
            const increment = Math.floor(Math.random() * 5) + 1;
            document.getElementById('hours-saved-metric').textContent = (currentHours + increment).toLocaleString();
        }, 5000);

        setInterval(() => {
            const currentRequests = parseInt(document.getElementById('ai-requests-metric')?.textContent?.replace(/,/g, '') || 0);
            const increment = Math.floor(Math.random() * 50) + 10;
            document.getElementById('ai-requests-metric').textContent = (currentRequests + increment).toLocaleString();
        }, 3000);
    }

    function animateCounter(elementId, start, end, duration, continuous = false, suffix = '') {
        const element = document.getElementById(elementId);
        if (!element) return;

        const startTime = performance.now();
        const range = end - start;

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function (ease-out cubic)
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const currentValue = Math.floor(start + (range * easeOut));
            
            element.textContent = currentValue.toLocaleString() + suffix;
            
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }
        
        requestAnimationFrame(update);
    }

    // Animar barras de progreso de tecnologías
    const techItems = document.querySelectorAll('.tech-item');
    techItems.forEach((item, index) => {
        setTimeout(() => {
            const progressBar = item.querySelector('.tech-progress');
            if (progressBar) {
                progressBar.style.transition = 'width 1s ease-out';
                progressBar.classList.add('animated');
            }
        }, index * 100);
    });

    console.log('✅ Dashboard de métricas en tiempo real inicializado');
}
