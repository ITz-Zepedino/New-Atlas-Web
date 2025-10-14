// modules/easterEggs.js - Easter Eggs para Developers

export function initEasterEggs() {
    // Console Art cuando se abre DevTools
    displayConsoleArt();
    
    // Konami Code (↑ ↑ ↓ ↓ ← → ← → B A)
    initKonamiCode();
    
    // Mensaje oculto en el código fuente
    addHiddenMessages();
    
    // Developer Mode
    initDeveloperMode();
    
    console.log('✅ Easter Eggs activados - ¿Puedes encontrarlos todos? 🥚');
}

function displayConsoleArt() {
    const art = `
%c
███╗   ██╗███████╗██╗    ██╗     █████╗ ████████╗██╗      █████╗ ███████╗
████╗  ██║██╔════╝██║    ██║    ██╔══██╗╚══██╔══╝██║     ██╔══██╗██╔════╝
██╔██╗ ██║█████╗  ██║ █╗ ██║    ███████║   ██║   ██║     ███████║███████╗
██║╚██╗██║██╔══╝  ██║███╗██║    ██╔══██║   ██║   ██║     ██╔══██║╚════██║
██║ ╚████║███████╗╚███╔███╔╝    ██║  ██║   ██║   ███████╗██║  ██║███████║
╚═╝  ╚═══╝╚══════╝ ╚══╝╚══╝     ╚═╝  ╚═╝   ╚═╝   ╚══════╝╚═╝  ╚═╝╚══════╝
                    ██████╗ ██╗   ██╗███╗   ██╗ █████╗ ███╗   ███╗██╗ ██████╗███╗   ███╗
                    ██╔══██╗╚██╗ ██╔╝████╗  ██║██╔══██╗████╗ ████║██║██╔════╝████╗ ████║
                    ██║  ██║ ╚████╔╝ ██╔██╗ ██║███████║██╔████╔██║██║██║     ██╔████╔██║
                    ██║  ██║  ╚██╔╝  ██║╚██╗██║██╔══██║██║╚██╔╝██║██║██║     ██║╚██╔╝██║
                    ██████╔╝   ██║   ██║ ╚████║██║  ██║██║ ╚═╝ ██║██║╚██████╗██║ ╚═╝ ██║
                    ╚═════╝    ╚═╝   ╚═╝  ╚═══╝╚═╝  ╚═╝╚═╝     ╚═╝╚═╝ ╚═════╝╚═╝     ╚═╝

%c👋 ¡Hola Developer!

%c¿Te gusta lo que ves? Nosotros también amamos el código limpio y las soluciones elegantes.

%c🚀 Estamos buscando talento como tú. 
%c📧 Envíanos tu CV a: jobs@newatlasdynamics.com
%c💼 O aplica directamente: https://newatlasdynamics.com/careers

%c🎮 Easter Egg #1: Prueba el Konami Code (↑ ↑ ↓ ↓ ← → ← → B A)
%c🎮 Easter Egg #2: Escribe "developer" en la consola
%c🎮 Easter Egg #3: Haz triple-click en el logo

%c💡 Tip: Revisa el código fuente, hay mensajes ocultos...

%cBuilt with ❤️ by New Atlas Dynamics | 2025
`;

    console.log(
        art,
        'color: #2563EB; font-weight: bold; font-size: 12px; line-height: 1.2;',
        'color: #10B981; font-size: 18px; font-weight: bold;',
        'color: #6B7280; font-size: 14px;',
        'color: #F59E0B; font-size: 14px; font-weight: bold;',
        'color: #3B82F6; font-size: 14px;',
        'color: #3B82F6; font-size: 14px;',
        'color: #EC4899; font-size: 12px; font-style: italic;',
        'color: #EC4899; font-size: 12px; font-style: italic;',
        'color: #EC4899; font-size: 12px; font-style: italic;',
        'color: #6B7280; font-size: 12px; font-style: italic;',
        'color: #9CA3AF; font-size: 10px;'
    );

    // Función global para developers
    window.developer = function() {
        console.clear();
        console.log('%c🎉 ¡Has desbloqueado el modo Developer!', 'color: #10B981; font-size: 24px; font-weight: bold;');
        console.log('%cAhora tienes acceso a funciones especiales:', 'color: #3B82F6; font-size: 14px;');
        console.log('%c- showMetrics() - Ver métricas de rendimiento', 'color: #6B7280; font-size: 12px;');
        console.log('%c- toggleGrid() - Mostrar/ocultar grid de diseño', 'color: #6B7280; font-size: 12px;');
        console.log('%c- theMatrix() - Activar modo Matrix', 'color: #6B7280; font-size: 12px;');
        console.log('%c- credits() - Ver créditos del equipo', 'color: #6B7280; font-size: 12px;');
        
        // Activar funciones especiales
        enableDeveloperMode();
    };

    window.showMetrics = function() {
        const metrics = {
            'Total de secciones': document.querySelectorAll('section').length,
            'Total de imágenes': document.querySelectorAll('img').length,
            'Total de enlaces': document.querySelectorAll('a').length,
            'Total de botones': document.querySelectorAll('button').length,
            'Peso de la página': `${(document.documentElement.innerHTML.length / 1024).toFixed(2)} KB`,
            'Módulos JS cargados': 11,
            'Features innovadoras': 10
        };
        console.table(metrics);
    };

    window.toggleGrid = function() {
        if (!document.getElementById('dev-grid')) {
            const grid = document.createElement('div');
            grid.id = 'dev-grid';
            grid.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: repeating-linear-gradient(
                    0deg,
                    rgba(255, 0, 0, 0.1) 0px,
                    transparent 1px,
                    transparent 20px
                ),
                repeating-linear-gradient(
                    90deg,
                    rgba(255, 0, 0, 0.1) 0px,
                    transparent 1px,
                    transparent 20px
                );
                pointer-events: none;
                z-index: 9999;
            `;
            document.body.appendChild(grid);
            console.log('✅ Grid activado');
        } else {
            document.getElementById('dev-grid').remove();
            console.log('❌ Grid desactivado');
        }
    };

    window.theMatrix = function() {
        console.log('%cWelcome to the Matrix...', 'color: #00FF00; font-size: 20px; font-weight: bold;');
        document.body.style.filter = 'hue-rotate(120deg)';
        document.body.style.transition = 'filter 1s';
        
        setTimeout(() => {
            document.body.style.filter = '';
        }, 5000);
    };

    window.credits = function() {
        console.log(`%c
╔════════════════════════════════════════╗
║                                        ║
║        NEW ATLAS DYNAMICS              ║
║        Team Credits 2025               ║
║                                        ║
╠════════════════════════════════════════╣
║                                        ║
║  🎨 UI/UX Design                       ║
║     → Atlas Design Team                ║
║                                        ║
║  💻 Frontend Development               ║
║     → Modern Web Stack                 ║
║                                        ║
║  🤖 AI/ML Integration                  ║
║     → Innovation Lab                   ║
║                                        ║
║  🏗️ Architecture                       ║
║     → Cloud & DevOps Team              ║
║                                        ║
║  ✨ Special Thanks                     ║
║     → A ti, por revisar el código     ║
║                                        ║
╚════════════════════════════════════════╝
        `, 'color: #3B82F6; font-family: monospace;');
    };
}

function initKonamiCode() {
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;

    document.addEventListener('keydown', (e) => {
        if (e.key === konamiCode[konamiIndex]) {
            konamiIndex++;
            
            if (konamiIndex === konamiCode.length) {
                activateKonamiCode();
                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
        }
    });
}

function activateKonamiCode() {
    // Confetti effect
    console.log('%c🎉 ¡KONAMI CODE ACTIVADO! 🎉', 'color: #FF0000; font-size: 32px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);');
    
    // Create confetti
    for (let i = 0; i < 100; i++) {
        createConfetti();
    }
    
    // Special message
    setTimeout(() => {
        alert('🎮 ¡Felicidades! Has desbloqueado el código secreto.\n\n🎁 Menciona "KONAMI2025" en tu consulta y obtén un 10% de descuento en tu primer proyecto.\n\n✨ Válido solo para los primeros 5 clientes que lo usen.');
    }, 500);

    // Easter egg badge
    if (!localStorage.getItem('konami-unlocked')) {
        localStorage.setItem('konami-unlocked', 'true');
        console.log('%c🏆 Achievement Unlocked: Konami Master', 'color: #FBBF24; font-size: 16px; font-weight: bold;');
    }
}

function createConfetti() {
    const confetti = document.createElement('div');
    const colors = ['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    confetti.style.cssText = `
        position: fixed;
        width: 10px;
        height: 10px;
        background: ${color};
        top: -10px;
        left: ${Math.random() * 100}vw;
        z-index: 9999;
        pointer-events: none;
        animation: confettiFall ${2 + Math.random() * 3}s linear forwards;
        transform: rotate(${Math.random() * 360}deg);
    `;
    
    document.body.appendChild(confetti);
    
    setTimeout(() => confetti.remove(), 5000);
}

// Add confetti animation
if (!document.getElementById('confetti-style')) {
    const style = document.createElement('style');
    style.id = 'confetti-style';
    style.textContent = `
        @keyframes confettiFall {
            to {
                transform: translateY(100vh) rotate(720deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

function addHiddenMessages() {
    // Mensajes ocultos en HTML comments (estos se agregan en el HTML)
    console.log('%c🔍 Revisa los comentarios HTML para encontrar mensajes secretos...', 'color: #9CA3AF; font-style: italic;');
}

function initDeveloperMode() {
    // Triple click en el logo activa modo especial
    const logo = document.querySelector('.logo img');
    if (logo) {
        let clickCount = 0;
        let clickTimer = null;

        logo.addEventListener('click', () => {
            clickCount++;
            
            if (clickCount === 1) {
                clickTimer = setTimeout(() => {
                    clickCount = 0;
                }, 500);
            }
            
            if (clickCount === 3) {
                clearTimeout(clickTimer);
                clickCount = 0;
                activateDeveloperMode();
            }
        });
    }
}

function activateDeveloperMode() {
    console.log('%c🎯 Developer Mode Activated!', 'color: #10B981; font-size: 24px; font-weight: bold;');
    
    // Mostrar todas las funciones disponibles
    window.developer();
    
    // Visual feedback
    document.body.style.outline = '3px dashed #10B981';
    setTimeout(() => {
        document.body.style.outline = '';
    }, 2000);
}

function enableDeveloperMode() {
    // Agregar badge de developer
    const badge = document.createElement('div');
    badge.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #10B981 0%, #3B82F6 100%);
        color: white;
        padding: 8px 16px;
        border-radius: 20px;
        font-size: 12px;
        font-weight: bold;
        z-index: 9999;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        animation: slideUp 0.3s ease-out;
    `;
    badge.textContent = '👨‍💻 Developer Mode Active';
    document.body.appendChild(badge);
    
    setTimeout(() => {
        badge.style.animation = 'slideDown 0.3s ease-out';
        setTimeout(() => badge.remove(), 300);
    }, 3000);

    // Agregar animación
    if (!document.getElementById('dev-animations')) {
        const style = document.createElement('style');
        style.id = 'dev-animations';
        style.textContent = `
            @keyframes slideUp {
                from {
                    opacity: 0;
                    transform: translateX(-50%) translateY(20px);
                }
                to {
                    opacity: 1;
                    transform: translateX(-50%) translateY(0);
                }
            }
            @keyframes slideDown {
                from {
                    opacity: 1;
                    transform: translateX(-50%) translateY(0);
                }
                to {
                    opacity: 0;
                    transform: translateX(-50%) translateY(20px);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Log inicial
console.log('%c💡 Hint: Hay 3 easter eggs escondidos. ¿Puedes encontrarlos?', 'color: #F59E0B; font-size: 14px; font-weight: bold;');
