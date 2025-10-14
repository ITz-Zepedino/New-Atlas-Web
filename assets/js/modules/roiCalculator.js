// modules/roiCalculator.js - Calculadora ROI Interactiva con Visualizaciones

export function initROICalculator() {
    const calculatorSection = `
        <section id="roi-calculator" class="roi-calculator-section">
            <div class="section-header">
                <h2>Calcula tu ROI Potencial</h2>
                <p>Descubre cuánto podrías ahorrar automatizando tus procesos con IA</p>
            </div>
            
            <div class="roi-calculator-container">
                <div class="calculator-inputs">
                    <div class="input-group">
                        <label for="employees">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"/>
                            </svg>
                            ¿Cuántas personas realizan tareas repetitivas?
                        </label>
                        <input type="number" id="employees" min="1" max="1000" value="10" />
                        <span class="input-hint">Personas en tareas manuales</span>
                    </div>

                    <div class="input-group">
                        <label for="hourly-rate">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                            </svg>
                            Costo promedio por hora (USD)
                        </label>
                        <input type="number" id="hourly-rate" min="5" max="200" value="15" />
                        <span class="input-hint">Salario promedio/hora de tu equipo</span>
                    </div>

                    <div class="input-group">
                        <label for="hours-per-day">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"/>
                            </svg>
                            Horas diarias en tareas repetitivas
                        </label>
                        <input type="number" id="hours-per-day" min="0.5" max="24" step="0.5" value="4" />
                        <span class="input-hint">Tiempo gastado en procesos manuales</span>
                    </div>

                    <div class="input-group">
                        <label for="automation-percentage">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"/>
                            </svg>
                            % de Automatización Estimada
                        </label>
                        <div class="slider-container">
                            <input type="range" id="automation-percentage" min="30" max="95" value="70" />
                            <span class="slider-value" id="automation-value">70%</span>
                        </div>
                        <span class="input-hint">Con IA normalmente automatizamos 60-90%</span>
                    </div>

                    <button class="cta-button calculate-btn" id="calculate-roi">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 15.75V18m-7.5-6.75h.008v.008H8.25v-.008zm0 2.25h.008v.008H8.25V13.5zm0 2.25h.008v.008H8.25v-.008zm0 2.25h.008v.008H8.25V18zm2.498-6.75h.007v.008h-.007v-.008zm0 2.25h.007v.008h-.007V13.5zm0 2.25h.007v.008h-.007v-.008zm0 2.25h.007v.008h-.007V18zm2.504-6.75h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V13.5zm0 2.25h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V18zm2.498-6.75h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V13.5zM8.25 6h7.5v2.25h-7.5V6zM12 2.25c-1.892 0-3.758.11-5.593.322C5.307 2.7 4.5 3.65 4.5 4.757V19.5a2.25 2.25 0 002.25 2.25h10.5a2.25 2.25 0 002.25-2.25V4.757c0-1.108-.806-2.057-1.907-2.185A48.507 48.507 0 0012 2.25z"/>
                        </svg>
                        Calcular Mi ROI
                    </button>
                </div>

                <div class="calculator-results" id="calculator-results">
                    <div class="results-header">
                        <h3>Tus Resultados</h3>
                        <p>Ahorro potencial con automatización inteligente</p>
                    </div>

                    <div class="results-grid">
                        <div class="result-card highlight">
                            <div class="result-icon">💰</div>
                            <div class="result-value" id="annual-savings">$0</div>
                            <div class="result-label">Ahorro Anual</div>
                        </div>

                        <div class="result-card">
                            <div class="result-icon">⏱️</div>
                            <div class="result-value" id="hours-saved">0</div>
                            <div class="result-label">Horas Ahorradas/Año</div>
                        </div>

                        <div class="result-card">
                            <div class="result-icon">📊</div>
                            <div class="result-value" id="roi-percentage">0%</div>
                            <div class="result-label">ROI Estimado</div>
                        </div>

                        <div class="result-card">
                            <div class="result-icon">📅</div>
                            <div class="result-value" id="payback-period">0</div>
                            <div class="result-label">Recuperación</div>
                        </div>
                    </div>

                    <div class="visualization-container">
                        <h4>Proyección de Ahorro</h4>
                        <canvas id="savings-chart"></canvas>
                    </div>

                    <div class="roi-breakdown">
                        <h4>Desglose Detallado</h4>
                        <div class="breakdown-item">
                            <span class="breakdown-label">Costo actual (anual)</span>
                            <span class="breakdown-value" id="current-cost">$0</span>
                        </div>
                        <div class="breakdown-item">
                            <span class="breakdown-label">Inversión en automatización (estimada)</span>
                            <span class="breakdown-value" id="investment-cost">$0</span>
                        </div>
                        <div class="breakdown-item">
                            <span class="breakdown-label">Costo después de automatización</span>
                            <span class="breakdown-value" id="future-cost">$0</span>
                        </div>
                        <div class="breakdown-item highlight">
                            <span class="breakdown-label">Ahorro neto (primer año)</span>
                            <span class="breakdown-value" id="net-savings">$0</span>
                        </div>
                    </div>

                    <div class="cta-results">
                        <p><strong>¿Te gustaría convertir estos números en realidad?</strong></p>
                        <a href="#contacto" class="cta-button">
                            Solicitar Consulta Gratis
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"/>
                            </svg>
                        </a>
                        <button class="secondary-button" id="download-report">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"/>
                            </svg>
                            Descargar Reporte PDF
                        </button>
                    </div>
                </div>
            </div>
        </section>
    `;

    // Insertar después de la sección de diferenciadores
    const diferentiadoresSection = document.getElementById('diferenciadores');
    if (diferentiadoresSection) {
        diferentiadoresSection.insertAdjacentHTML('afterend', calculatorSection);
    }

    // Event listeners
    const automationSlider = document.getElementById('automation-percentage');
    const automationValue = document.getElementById('automation-value');
    const calculateBtn = document.getElementById('calculate-roi');
    const resultsDiv = document.getElementById('calculator-results');

    // Actualizar valor del slider
    automationSlider?.addEventListener('input', (e) => {
        automationValue.textContent = `${e.target.value}%`;
    });

    // Calcular ROI
    calculateBtn?.addEventListener('click', calculateROI);

    function calculateROI() {
        const employees = parseInt(document.getElementById('employees')?.value || 0);
        const hourlyRate = parseFloat(document.getElementById('hourly-rate')?.value || 0);
        const hoursPerDay = parseFloat(document.getElementById('hours-per-day')?.value || 0);
        const automationPercentage = parseFloat(document.getElementById('automation-percentage')?.value || 0) / 100;

        // Cálculos
        const workDaysPerYear = 250;
        const currentAnnualCost = employees * hourlyRate * hoursPerDay * workDaysPerYear;
        const hoursSavedPerYear = employees * hoursPerDay * workDaysPerYear * automationPercentage;
        const annualSavings = currentAnnualCost * automationPercentage;
        
        // Estimación de inversión (basado en complejidad)
        const estimatedInvestment = Math.min(employees * 2000, annualSavings * 0.4);
        const netSavingsFirstYear = annualSavings - estimatedInvestment;
        const paybackMonths = Math.ceil((estimatedInvestment / annualSavings) * 12);
        const roi = ((annualSavings - estimatedInvestment) / estimatedInvestment) * 100;

        // Actualizar UI
        document.getElementById('annual-savings').textContent = formatCurrency(annualSavings);
        document.getElementById('hours-saved').textContent = formatNumber(hoursSavedPerYear) + ' hrs';
        document.getElementById('roi-percentage').textContent = formatNumber(roi) + '%';
        document.getElementById('payback-period').textContent = paybackMonths + ' meses';
        
        document.getElementById('current-cost').textContent = formatCurrency(currentAnnualCost);
        document.getElementById('investment-cost').textContent = formatCurrency(estimatedInvestment);
        document.getElementById('future-cost').textContent = formatCurrency(currentAnnualCost * (1 - automationPercentage));
        document.getElementById('net-savings').textContent = formatCurrency(netSavingsFirstYear);

        // Mostrar resultados con animación
        resultsDiv.style.display = 'block';
        resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        // Animar números
        animateValue('annual-savings', 0, annualSavings, 1500, formatCurrency);
        animateValue('hours-saved', 0, hoursSavedPerYear, 1500, (val) => formatNumber(val) + ' hrs');

        // Crear gráfico
        createSavingsChart(annualSavings, estimatedInvestment);
    }

    function formatCurrency(value) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    }

    function formatNumber(value) {
        return new Intl.NumberFormat('en-US', {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    }

    function animateValue(elementId, start, end, duration, formatter) {
        const element = document.getElementById(elementId);
        if (!element) return;

        const startTime = performance.now();
        
        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function (ease-out)
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const currentValue = start + (end - start) * easeOut;
            
            element.textContent = formatter ? formatter(currentValue) : Math.floor(currentValue);
            
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }
        
        requestAnimationFrame(update);
    }

    function createSavingsChart(annualSavings, investment) {
        const canvas = document.getElementById('savings-chart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const width = canvas.parentElement.clientWidth;
        const height = 300;
        canvas.width = width;
        canvas.height = height;

        // Colores
        const primaryColor = getComputedStyle(document.documentElement).getPropertyValue('--color-primary').trim();
        const successColor = getComputedStyle(document.documentElement).getPropertyValue('--color-success').trim();

        // Datos para 5 años
        const years = ['Año 1', 'Año 2', 'Año 3', 'Año 4', 'Año 5'];
        const savings = [
            annualSavings - investment,
            annualSavings,
            annualSavings,
            annualSavings,
            annualSavings
        ];

        // Calcular acumulado
        const cumulative = savings.reduce((acc, val, i) => {
            acc.push((acc[i - 1] || 0) + val);
            return acc;
        }, []);

        // Dibujar gráfico simple
        const padding = 60;
        const chartWidth = width - padding * 2;
        const chartHeight = height - padding * 2;
        const maxValue = Math.max(...cumulative);
        const barWidth = chartWidth / years.length - 20;

        // Limpiar canvas
        ctx.clearRect(0, 0, width, height);

        // Dibujar barras
        years.forEach((year, i) => {
            const barHeight = (cumulative[i] / maxValue) * chartHeight;
            const x = padding + i * (chartWidth / years.length) + 10;
            const y = height - padding - barHeight;

            // Gradiente
            const gradient = ctx.createLinearGradient(0, y, 0, height - padding);
            gradient.addColorStop(0, primaryColor || '#2563EB');
            gradient.addColorStop(1, successColor || '#10B981');

            ctx.fillStyle = gradient;
            ctx.fillRect(x, y, barWidth, barHeight);

            // Etiqueta año
            ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--secondary-text-color') || '#666';
            ctx.font = '12px Inter';
            ctx.textAlign = 'center';
            ctx.fillText(year, x + barWidth / 2, height - padding + 20);

            // Valor
            ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--primary-text-color') || '#000';
            ctx.font = 'bold 12px Inter';
            ctx.fillText(formatCurrency(cumulative[i]), x + barWidth / 2, y - 10);
        });

        // Título
        ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--primary-text-color') || '#000';
        ctx.font = 'bold 14px Inter';
        ctx.textAlign = 'left';
        ctx.fillText('Ahorro Acumulado (5 años)', padding, 30);
    }

    // Download report (simulado)
    document.getElementById('download-report')?.addEventListener('click', () => {
        alert('📄 Función de descarga de PDF en desarrollo.\n\nPróximamente podrás descargar un reporte completo con:\n\n✅ Análisis detallado de ROI\n✅ Gráficos y visualizaciones\n✅ Recomendaciones personalizadas\n✅ Plan de implementación\n\nPor ahora, puedes contactarnos para recibir un análisis personalizado.');
    });

    console.log('✅ Calculadora ROI inicializada');
}
