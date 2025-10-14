// modules/aiChatbot.js - Chatbot IA Conversacional Inteligente

export function initAIChatbot() {
    const chatbotHTML = `
        <div class="ai-chatbot" id="ai-chatbot">
            <button class="chatbot-toggle" id="chatbot-toggle" aria-label="Abrir asistente IA">
                <svg class="chatbot-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16.5 7.5h-9v9h9v-9z"/>
                    <path fill-rule="evenodd" d="M8.25 2.75a.75.75 0 01.75-.75h6a.75.75 0 01.75.75v.75h3.75a.75.75 0 01.75.75v16.5a.75.75 0 01-.75.75H4.5a.75.75 0 01-.75-.75V4.25a.75.75 0 01.75-.75h3.75v-.75zm1.5.75v.75h4.5v-.75h-4.5zm-3 2.25v15h10.5v-15H6.75z" clip-rule="evenodd"/>
                    <circle cx="12" cy="10" r="1.5" fill="currentColor"/>
                    <circle cx="8.5" cy="10" r="1" fill="currentColor"/>
                    <circle cx="15.5" cy="10" r="1" fill="currentColor"/>
                    <path d="M9 13.5c.5.8 1.5 1.5 3 1.5s2.5-.7 3-1.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" fill="none"/>
                </svg>
                <span class="pulse-ring"></span>
            </button>
            <div class="chatbot-window" id="chatbot-window">
                <div class="chatbot-header">
                    <div class="chatbot-header-info">
                        <div class="chatbot-avatar">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"/>
                            </svg>
                        </div>
                        <div>
                            <h4>Atlas AI Assistant</h4>
                            <span class="status-indicator">
                                <span class="status-dot"></span>
                                En línea
                            </span>
                        </div>
                    </div>
                    <button class="chatbot-close" id="chatbot-close" aria-label="Cerrar chat">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                    </button>
                </div>
                <div class="chatbot-messages" id="chatbot-messages">
                    <div class="message bot-message">
                        <div class="message-avatar">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"/>
                            </svg>
                        </div>
                        <div class="message-content">
                            <p>¡Hola! 👋 Soy tu asistente virtual de New Atlas Dynamics.</p>
                            <p>¿En qué puedo ayudarte hoy?</p>
                            <div class="quick-replies">
                                <button class="quick-reply" data-message="¿Qué servicios ofrecen?">💼 Servicios</button>
                                <button class="quick-reply" data-message="¿Cuánto cuesta un proyecto?">💰 Precios</button>
                                <button class="quick-reply" data-message="Quiero agendar una reunión">📅 Agendar reunión</button>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="chatbot-typing" id="chatbot-typing" style="display: none;">
                    <div class="typing-indicator">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                    <span class="typing-text">Atlas AI está escribiendo...</span>
                </div>
                <form class="chatbot-input-form" id="chatbot-form">
                    <input 
                        type="text" 
                        class="chatbot-input" 
                        id="chatbot-input" 
                        placeholder="Escribe tu mensaje..."
                        autocomplete="off"
                    />
                    <button type="submit" class="chatbot-send" aria-label="Enviar mensaje">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z"/>
                        </svg>
                    </button>
                </form>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', chatbotHTML);

    const chatbotToggle = document.getElementById('chatbot-toggle');
    const chatbotWindow = document.getElementById('chatbot-window');
    const chatbotClose = document.getElementById('chatbot-close');
    const chatbotForm = document.getElementById('chatbot-form');
    const chatbotInput = document.getElementById('chatbot-input');
    const chatbotMessages = document.getElementById('chatbot-messages');
    const chatbotTyping = document.getElementById('chatbot-typing');

    // Knowledge base del chatbot
    const knowledgeBase = {
        servicios: {
            keywords: ['servicio', 'hacen', 'ofrecen', 'desarrollo', 'automatización', 'ia'],
            response: `Ofrecemos soluciones de software personalizadas:

• 🤖 **Automatización con IA**: Reducimos tareas manuales hasta un 90%
• 💻 **Desarrollo a Medida**: Software que se adapta perfectamente a tu negocio
• 🔄 **Integración de Sistemas**: Conectamos tus herramientas existentes
• 📊 **Consultoría Tecnológica**: Te guiamos en tu transformación digital

¿Te gustaría saber más sobre alguno en particular?`
        },
        precios: {
            keywords: ['precio', 'costo', 'cuanto', 'tarifa', 'presupuesto', 'inversión'],
            response: `Nuestros proyectos se adaptan a tus necesidades:

• **Proyectos básicos**: Desde $2,000 USD (4-6 semanas)
• **Proyectos medianos**: $5,000 - $15,000 USD (2-3 meses)
• **Soluciones enterprise**: Desde $20,000 USD (3+ meses)

Trabajamos con **precio fijo** para que tengas certeza de inversión. 

💡 Como referencia: nuestro cliente TusDeudas.com ahorró más de $150,000 USD anuales en costos operativos.

¿Te gustaría una cotización personalizada?`
        },
        reunion: {
            keywords: ['reunion', 'agendar', 'llamar', 'hablar', 'contacto', 'cita'],
            response: `¡Excelente! Me encantaría conectarte con nuestro equipo. 📅

Para agendar una reunión estratégica (30-45 min):

1. **Completa el formulario** en la sección de contacto
2. O escríbenos directamente a: **contacto@newatlasdynamics.com**
3. O por WhatsApp: **+56 9 1234 5678**

En la reunión:
✅ Analizamos tu desafío específico
✅ Te mostramos casos similares
✅ Te damos una estimación inicial

¿Prefieres que te contacte por email o WhatsApp?`
        },
        caso_exito: {
            keywords: ['ejemplo', 'caso', 'éxito', 'proyecto', 'cliente', 'referencia', 'tusdeudas'],
            response: `Te cuento sobre nuestro caso estrella: **TusDeudas.com** 🚀

📊 **El Desafío:**
Procesaban miles de deudas manualmente con 30 personas trabajando sin parar.

💡 **Nuestra Solución:**
Sistema automatizado con IA que gestiona todo el proceso.

🎯 **Resultados:**
• Reducción de **90% en personal** (30 → 3 personas)
• Ahorro de **cientos de horas mensuales**
• ROI recuperado en **menos de 6 meses**

¿Tu empresa tiene procesos repetitivos que podrían automatizarse?`
        },
        tiempo: {
            keywords: ['tiempo', 'demora', 'cuando', 'plazo', 'duración', 'rápido'],
            response: `Trabajamos con **metodología ágil** para entregarte valor rápido:

⏱️ **Proyectos básicos**: 4-6 semanas
⏱️ **Proyectos medianos**: 2-3 meses  
⏱️ **Soluciones complejas**: 3-6 meses

Lo mejor: Entregamos **funcionalidad incremental**
✅ Semana 2: Primer prototipo funcional
✅ Semana 4: MVP en producción
✅ Continuo: Mejoras y nuevas funcionalidades

Somos una empresa nueva con tecnología fresca, sin burocracia que nos frene.

¿Qué tan urgente es tu proyecto?`
        },
        tecnologias: {
            keywords: ['tecnología', 'lenguaje', 'programación', 'stack', 'herramienta', 'python', 'django'],
            response: `Usamos el **stack tecnológico más moderno** 🔧:

**Backend:**
• Python & Django
• Node.js & Express
• APIs RESTful

**IA & Automatización:**
• OpenAI GPT-4
• LangChain
• Machine Learning

**Frontend:**
• React & Next.js
• Vue.js
• TypeScript

**Cloud & DevOps:**
• AWS / Google Cloud
• Docker & Kubernetes
• CI/CD automatizado

Elegimos la mejor tecnología para **tu caso específico**, no imponemos un stack único.

¿Tienes alguna preferencia tecnológica?`
        },
        ia: {
            keywords: ['inteligencia artificial', 'ai', 'machine learning', 'chatbot', 'gpt', 'automatizar'],
            response: `La **IA es nuestro superpoder** 🤖✨

Aplicamos IA para:

**1. Automatización Inteligente**
• Clasificación de documentos
• Extracción de datos
• Respuestas automáticas

**2. Análisis Predictivo**
• Forecasting de ventas
• Detección de anomalías
• Optimización de procesos

**3. Chatbots & Asistentes**
• Atención al cliente 24/7
• Calificación de leads
• Soporte técnico automatizado

**4. Procesamiento de Lenguaje**
• Análisis de sentimientos
• Resúmenes automáticos
• Traducción inteligente

De hecho, ¡estás hablando con uno de nuestros desarrollos de IA ahora mismo! 😊

¿Qué proceso de tu empresa te gustaría automatizar con IA?`
        }
    };

    // Abrir/cerrar chatbot
    chatbotToggle.addEventListener('click', () => {
        chatbotWindow.classList.add('open');
        chatbotToggle.style.display = 'none';
        setTimeout(() => chatbotInput.focus(), 300);
    });

    chatbotClose.addEventListener('click', () => {
        chatbotWindow.classList.remove('open');
        chatbotToggle.style.display = 'flex';
    });

    // Quick replies
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('quick-reply')) {
            const message = e.target.dataset.message;
            chatbotInput.value = message;
            chatbotForm.dispatchEvent(new Event('submit'));
        }
    });

    // Procesar mensaje
    chatbotForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const userMessage = chatbotInput.value.trim();
        if (!userMessage) return;

        // Agregar mensaje del usuario
        addMessage(userMessage, 'user');
        chatbotInput.value = '';

        // Mostrar indicador de escritura
        showTyping();

        // Simular delay de procesamiento IA
        await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 1000));

        // Generar respuesta
        const response = generateResponse(userMessage);
        hideTyping();
        addMessage(response, 'bot');
    });

    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;

        if (sender === 'bot') {
            messageDiv.innerHTML = `
                <div class="message-avatar">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"/>
                    </svg>
                </div>
                <div class="message-content">
                    <p>${text.replace(/\n/g, '</p><p>')}</p>
                </div>
            `;
        } else {
            messageDiv.innerHTML = `
                <div class="message-content">
                    <p>${text}</p>
                </div>
            `;
        }

        chatbotMessages.appendChild(messageDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    function showTyping() {
        chatbotTyping.style.display = 'flex';
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    function hideTyping() {
        chatbotTyping.style.display = 'none';
    }

    function generateResponse(userMessage) {
        const lowerMessage = userMessage.toLowerCase();
        
        // Buscar coincidencias en knowledge base
        for (const [key, data] of Object.entries(knowledgeBase)) {
            if (data.keywords.some(keyword => lowerMessage.includes(keyword))) {
                return data.response;
            }
        }

        // Respuestas para saludos
        if (/^(hola|hey|hi|buenos|buenas|ola)/i.test(lowerMessage)) {
            return `¡Hola! 😊 Encantado de ayudarte. 

Puedo contarte sobre:
• Nuestros servicios de desarrollo y automatización
• Precios y tiempos de implementación
• Casos de éxito como TusDeudas.com
• Agendar una reunión con el equipo

¿Qué te gustaría saber?`;
        }

        // Respuesta por defecto
        return `Gracias por tu mensaje. 

Para darte la mejor información, puedo ayudarte con:

💼 **Servicios** - Qué podemos hacer por tu empresa
💰 **Precios** - Inversión estimada para tu proyecto
📊 **Casos de éxito** - Ejemplos reales de impacto
📅 **Agendar reunión** - Conectar con nuestro equipo
🤖 **IA y Automatización** - Cómo transformar tu operación

También puedes escribirnos directamente a:
📧 contacto@newatlasdynamics.com
📱 WhatsApp: +56 9 1234 5678

¿Sobre qué te gustaría saber más?`;
    }

    console.log('✅ Chatbot IA inicializado');
}
