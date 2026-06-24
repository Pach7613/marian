const RESPUESTAS_VALIDAS = ["flor", "una flor", "flores", "la flor", "rosa", "una rosa", "una rosa azul"];

const TEXTO_CARTA = `Para mi argentina... 🤍

Quería devolverte un poquito de toda esa magia que me diste en tu carta, así que he construido este pequeño detalle para ti.

Me sigo acordando del día que te regalé esa flor. Ver tu reacción, tus ojos y cómo te emocionaste me hizo ver que había encontrado a alguien diferente y me dejó claro algo que hoy te confirmo: quiero cuidarte. 

Me escribiste que conmigo te sientes en paz y que tu mente se calla, ojalá supieras la paz que me da a mí verte sonreír todos los días. Tú me diste las gracias por mostrarte que ser amada es lindo, pero yo te doy las gracias a ti por dejarme entrar. Prometo seguir bancándome tus locuras, compartiendo momentos inolvidable juntos y siendo ese equipo del que hablaste.

A la Marian de 4 años le digo que puede estar tranquila, que aquí voy a estar para levantarla si se cae. Y a la Marian de hoy, simplemente gracias por aparecer de la forma más loca e ilógica posible. Gracias por hacerme sentir tan especial y por dejarme ver todas tus facetas. Eres increíble, tal y como eres, eres MI SUERTE. Vos sos de fierro, como una chica me enseñó a decir...

Te quiere,
el de los ojitos azules y rulitos rubios`;

const VELOCIDAD_ESCRITURA = 45;

const lockScreen = document.getElementById('lock-screen');
const lockCardContent = document.getElementById('lock-card-content');
const lightBloomAnim = document.getElementById('light-bloom-animation');
const mainContent = document.getElementById('main-content');
const passwordInput = document.getElementById('password-input');
const unlockBtn = document.getElementById('unlock-btn');
const errorMsg = document.getElementById('error-msg');
const particleBackground = document.getElementById('particle-background');
const typewriterContainer = document.getElementById('typewriter-text');

const welcomePanel = document.getElementById('welcome-panel');
const letterPanel = document.getElementById('letter-panel');
const galleryPanel = document.getElementById('gallery-panel');
const startSequenceBtn = document.getElementById('start-sequence-btn');
const showGalleryBtn = document.getElementById('show-gallery-btn');
const bgMusic = document.getElementById('bg-music');

// --- SISTEMA DE PARTÍCULAS LUMINOSAS ---
function generarParticula() {
    const particle = document.createElement('div');
    particle.classList.add('light-particle');
    
    particle.style.left = Math.random() * 100 + 'vw';
    const tamaño = Math.random() * 6 + 3; // Pequeñas motas de luz (3 a 9px)
    particle.style.width = tamaño + 'px';
    particle.style.height = tamaño + 'px';
    
    const duracion = Math.random() * 5 + 4; // Entre 4 y 9 segundos
    particle.style.animationDuration = duracion + 's';
    
    particleBackground.appendChild(particle);
    setTimeout(() => { particle.remove(); }, duracion * 1000);
}
setInterval(generarParticula, 300);

// --- CONTROL DE ACCESO ---
unlockBtn.addEventListener('click', evaluarPassword);
passwordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') evaluarPassword();
});

function evaluarPassword() {
    const intento = passwordInput.value.trim().toLowerCase();
    const esCorrecto = RESPUESTAS_VALIDAS.some(palabra => intento.includes(palabra));

    if (esCorrecto) {
        errorMsg.style.opacity = '0';
        
        // Pausamos la animación de levitación para que no luche con el transform de salida
        lockCardContent.classList.add('unlocking');
        lockCardContent.style.opacity = '0';
        lockCardContent.style.transform = 'scale(0.9)';
        
        // Destello de luz expansivo
        lightBloomAnim.classList.remove('hidden-element');
        setTimeout(() => { lightBloomAnim.classList.add('bloom'); }, 50);
        
        setTimeout(() => {
            lockScreen.style.display = 'none';
            mainContent.classList.remove('hidden');
        }, 800); 

    } else {
        errorMsg.style.opacity = '1';
        passwordInput.value = '';
        
        let pos = 0;
        const shake = setInterval(() => {
            pos = pos === 0 ? 8 : (pos > 0 ? -8 : 0);
            passwordInput.style.transform = `translateX(${pos}px)`;
        }, 50);
        setTimeout(() => { clearInterval(shake); passwordInput.style.transform = 'translateX(0)'; }, 400);
    }
}

// --- SECUENCIAS ---
startSequenceBtn.addEventListener('click', () => {
    cambiarPanel(welcomePanel, letterPanel);
    setTimeout(ejecutarMaquinaEscribir, 1000);

    // Arrancamos la música aquí: el navegador lo permite porque es dentro
    // de un evento de click del usuario (política antiautopaly del navegador)
    bgMusic.volume = 0;
    bgMusic.play().then(() => {
        // Fade-in suave: subimos el volumen poco a poco para no sobresaltar
        let vol = 0;
        const fadeIn = setInterval(() => {
            vol = Math.min(vol + 0.02, 0.5); // Volumen máximo al 50%
            bgMusic.volume = vol;
            if (vol >= 0.5) clearInterval(fadeIn);
        }, 80);
    }).catch(() => {
        // Si el navegador lo bloquea igualmente, simplemente no suena
        console.warn('El navegador bloqueó la reproducción de audio.');
    });
});

let letraIndex = 0;
function ejecutarMaquinaEscribir() {
    if (letraIndex < TEXTO_CARTA.length) {
        // Usamos textContent en lugar de innerHTML para mayor seguridad y rendimiento
        typewriterContainer.textContent += TEXTO_CARTA.charAt(letraIndex);
        letraIndex++;
        setTimeout(ejecutarMaquinaEscribir, VELOCIDAD_ESCRITURA);
    } else {
        showGalleryBtn.classList.remove('hidden-element');
    }
}

showGalleryBtn.addEventListener('click', () => {
    cambiarPanel(letterPanel, galleryPanel);
});

function cambiarPanel(panelOcultar, panelMostrar) {
    panelOcultar.classList.add('hidden-panel');
    panelOcultar.classList.remove('active-panel');
    setTimeout(() => {
        panelOcultar.classList.add('hidden-element');
        panelMostrar.classList.remove('hidden-element', 'hidden-panel');
        panelMostrar.classList.add('active-panel');
    }, 800); 
}

function flipCard(card) { card.classList.toggle('flipped'); }