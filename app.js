// ==========================================
// WORKOUT TIMER APP - JavaScript Principal
// ==========================================

// Estado de la aplicación
const AppState = {
    // Configuración
    settings: {
        totalReps: 12,
        exerciseTime: 45,
        restTime: 90
    },
    
    // Estado actual
    currentRep: 1,
    phase: 'idle', // 'idle', 'exercise', 'rest', 'completed'
    sessionState: 'notStarted', // 'notStarted', 'running', 'paused', 'stopped'
    
    // Temporizadores
    exerciseTimeRemaining: 0,
    restTimeRemaining: 0,
    totalSessionTime: 0,
    totalExerciseTime: 0,
    
    // Control de timer
    timerInterval: null,
    lastTapTime: null
};

// ==========================================
// INICIALIZACIÓN
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    registerServiceWorker();
});

function initializeApp() {
    loadSettings();
    updateUI();
    setupEventListeners();
    preventZoom();
    preventPullToRefresh();
}

function loadSettings() {
    const saved = localStorage.getItem('workoutSettings');
    if (saved) {
        AppState.settings = JSON.parse(saved);
        document.getElementById('totalRepsInput').value = AppState.settings.totalReps;
        document.getElementById('exerciseTimeInput').value = AppState.settings.exerciseTime;
        document.getElementById('restTimeInput').value = AppState.settings.restTime;
    }
}

function saveSettings() {
    localStorage.setItem('workoutSettings', JSON.stringify(AppState.settings));
}

// ==========================================
// CONTROL DE AJUSTES
// ==========================================

function adjustSetting(setting, delta) {
    const input = document.getElementById(`${setting}Input`);
    let value = parseInt(input.value);
    const min = parseInt(input.min);
    const max = parseInt(input.max);
    
    value += delta;
    
    if (value >= min && value <= max) {
        input.value = value;
        AppState.settings[setting] = value;
        saveSettings();
        updateUI();
        vibrateLight();
    }
}

// ==========================================
// CONTROL PRINCIPAL DEL WORKOUT
// ==========================================

function startWorkout() {
    AppState.sessionState = 'running';
    AppState.currentRep = 1;
    AppState.phase = 'exercise';
    AppState.exerciseTimeRemaining = AppState.settings.exerciseTime;
    AppState.restTimeRemaining = AppState.settings.restTime;
    AppState.totalSessionTime = 0;
    AppState.totalExerciseTime = 0;
    
    // Ocultar panel de configuración
    document.getElementById('settings-panel').classList.add('hidden');
    
    // Vibración de inicio
    vibrateStart();
    
    // Iniciar timer
    startTimer();
    updateUI();
    updateControlButtons();
}

function pauseWorkout() {
    AppState.sessionState = 'paused';
    stopTimer();
    vibrateLight();
    updateControlButtons();
}

function resumeWorkout() {
    AppState.sessionState = 'running';
    startTimer();
    vibrateLight();
    updateControlButtons();
}

function stopWorkout() {
    // Detectar doble tap
    const now = Date.now();
    if (AppState.lastTapTime && (now - AppState.lastTapTime) < 500) {
        // Doble tap detectado - resetear completamente
        resetWorkout();
    } else {
        AppState.lastTapTime = now;
        // Mostrar toast indicando que debe presionar de nuevo
        showToast('Presiona de nuevo para detener');
    }
}

function resetWorkout() {
    stopTimer();
    
    AppState.currentRep = 1;
    AppState.phase = 'idle';
    AppState.sessionState = 'notStarted';
    AppState.exerciseTimeRemaining = 0;
    AppState.restTimeRemaining = 0;
    AppState.totalSessionTime = 0;
    AppState.totalExerciseTime = 0;
    AppState.lastTapTime = null;
    
    // Mostrar panel de configuración
    document.getElementById('settings-panel').classList.remove('hidden');
    
    vibrateLight();
    updateUI();
    updateControlButtons();
}

function completeWorkout() {
    AppState.phase = 'completed';
    AppState.sessionState = 'stopped';
    stopTimer();
    
    vibrateComplete();
    showToast('¡Entrenamiento completado! 🎉');
    
    setTimeout(() => {
        resetWorkout();
    }, 3000);
}

// ==========================================
// TIMER LOGIC
// ==========================================

function startTimer() {
    stopTimer(); // Asegurar que no hay timers duplicados
    
    AppState.timerInterval = setInterval(() => {
        tick();
    }, 1000);
}

function stopTimer() {
    if (AppState.timerInterval) {
        clearInterval(AppState.timerInterval);
        AppState.timerInterval = null;
    }
}

function tick() {
    if (AppState.sessionState !== 'running') return;
    
    AppState.totalSessionTime++;
    
    if (AppState.phase === 'exercise') {
        tickExercise();
    } else if (AppState.phase === 'rest') {
        tickRest();
    }
    
    updateUI();
}

function tickExercise() {
    AppState.exerciseTimeRemaining--;
    AppState.totalExerciseTime++;
    
    if (AppState.exerciseTimeRemaining <= 0) {
        // Fin del ejercicio
        vibrateEnd();
        
        if (AppState.currentRep >= AppState.settings.totalReps) {
            // Completado
            completeWorkout();
        } else {
            // Pasar a descanso
            AppState.phase = 'rest';
            AppState.restTimeRemaining = AppState.settings.restTime;
        }
    }
}

function tickRest() {
    AppState.restTimeRemaining--;
    
    if (AppState.restTimeRemaining <= 0) {
        // Fin del descanso
        AppState.currentRep++;
        AppState.phase = 'exercise';
        AppState.exerciseTimeRemaining = AppState.settings.exerciseTime;
        
        vibrateStart();
    }
}

// ==========================================
// VIBRACIÓN HÁPTICA
// ==========================================

function vibrateStart() {
    // 1 vibración de 0.5 segundos
    if ('vibrate' in navigator) {
        navigator.vibrate(500);
    }
}

function vibrateEnd() {
    // 2 vibraciones de 0.25 segundos con intervalo de 0.25s
    if ('vibrate' in navigator) {
        navigator.vibrate([250, 250, 250]);
    }
}

function vibrateComplete() {
    // 3 vibraciones de 0.5 segundos con intervalo de 0.25s
    if ('vibrate' in navigator) {
        navigator.vibrate([500, 250, 500, 250, 500]);
    }
}

function vibrateLight() {
    // Vibración ligera para feedback de UI
    if ('vibrate' in navigator) {
        navigator.vibrate(10);
    }
}

// ==========================================
// ACTUALIZACIÓN DE UI
// ==========================================

function updateUI() {
    updateHeader();
    updateTimerCards();
    updateTotalTime();
    updateProgressBar();
}

function updateHeader() {
    document.getElementById('currentRep').textContent = AppState.currentRep;
    document.getElementById('totalReps').textContent = AppState.settings.totalReps;
}

function updateTimerCards() {
    const exerciseCard = document.querySelector('.timer-card.exercise');
    const restCard = document.querySelector('.timer-card.rest');
    
    // Actualizar tiempos
    if (AppState.sessionState === 'running' || AppState.sessionState === 'paused') {
        document.getElementById('exerciseTime').textContent = formatTime(AppState.exerciseTimeRemaining);
        document.getElementById('restTime').textContent = formatTime(AppState.restTimeRemaining);
    } else {
        document.getElementById('exerciseTime').textContent = formatTime(AppState.settings.exerciseTime);
        document.getElementById('restTime').textContent = formatTime(AppState.settings.restTime);
    }
    
    // Marcar tarjeta activa
    exerciseCard.classList.remove('active');
    restCard.classList.remove('active');
    
    if (AppState.phase === 'exercise') {
        exerciseCard.classList.add('active');
    } else if (AppState.phase === 'rest') {
        restCard.classList.add('active');
    }
}

function updateTotalTime() {
    const totalDuration = AppState.settings.totalReps * 
        (AppState.settings.exerciseTime + AppState.settings.restTime);
    
    if (AppState.sessionState === 'running' || AppState.sessionState === 'paused') {
        document.getElementById('totalTime').textContent = formatTime(AppState.totalSessionTime);
    } else {
        document.getElementById('totalTime').textContent = formatTime(totalDuration);
    }
}

function updateProgressBar() {
    const totalDuration = AppState.settings.totalReps * 
        (AppState.settings.exerciseTime + AppState.settings.restTime);
    
    const progress = totalDuration > 0 
        ? (AppState.totalSessionTime / totalDuration) * 100 
        : 0;
    
    document.getElementById('progressFill').style.width = `${Math.min(progress, 100)}%`;
}

function updateControlButtons() {
    const container = document.getElementById('controlButtons');
    
    let html = '';
    
    switch (AppState.sessionState) {
        case 'notStarted':
        case 'stopped':
            html = `
                <button class="btn btn-primary" onclick="startWorkout()">
                    COMENZAR
                </button>
            `;
            break;
            
        case 'running':
            html = `
                <button class="btn btn-secondary" onclick="pauseWorkout()">
                    PAUSAR
                </button>
            `;
            break;
            
        case 'paused':
            html = `
                <button class="btn btn-success" onclick="resumeWorkout()">
                    CONTINUAR
                </button>
                <button class="btn btn-danger" onclick="stopWorkout()">
                    PARAR
                </button>
            `;
            break;
    }
    
    container.innerHTML = html;
}

// ==========================================
// UTILIDADES
// ==========================================

function formatTime(seconds) {
    const mins = Math.floor(Math.max(0, seconds) / 60);
    const secs = Math.max(0, seconds) % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function showToast(message, duration = 2000) {
    // Remover toast existente
    const existing = document.querySelector('.toast');
    if (existing) {
        existing.remove();
    }
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, duration);
}

// ==========================================
// EVENT LISTENERS
// ==========================================

function setupEventListeners() {
    // Prevenir scroll cuando está en pausa en iOS
    document.addEventListener('touchmove', (e) => {
        if (AppState.sessionState === 'running') {
            // Permitir scroll solo en el área de contenido principal
            const target = e.target;
            const mainContent = document.getElementById('main-content');
            if (!mainContent.contains(target)) {
                e.preventDefault();
            }
        }
    }, { passive: false });
    
    // Manejar visibilidad de la página
    document.addEventListener('visibilitychange', () => {
        if (document.hidden && AppState.sessionState === 'running') {
            // Página oculta pero timer sigue corriendo
            // El timer continuará en background
        }
    });
    
    // Wake Lock API para prevenir que la pantalla se apague
    if ('wakeLock' in navigator) {
        requestWakeLock();
    }
}

// Wake Lock para mantener pantalla encendida durante ejercicio
let wakeLock = null;

async function requestWakeLock() {
    try {
        if ('wakeLock' in navigator && AppState.sessionState === 'running') {
            wakeLock = await navigator.wakeLock.request('screen');
        }
    } catch (err) {
        console.log('Wake Lock error:', err);
    }
}

// Liberar wake lock cuando se pausa
function releaseWakeLock() {
    if (wakeLock) {
        wakeLock.release();
        wakeLock = null;
    }
}

// Prevenir zoom en iOS
function preventZoom() {
    document.addEventListener('gesturestart', (e) => {
        e.preventDefault();
    });
    
    document.addEventListener('gesturechange', (e) => {
        e.preventDefault();
    });
    
    document.addEventListener('gestureend', (e) => {
        e.preventDefault();
    });
}

// Prevenir pull to refresh en iOS
function preventPullToRefresh() {
    let lastY = 0;
    
    document.addEventListener('touchstart', (e) => {
        lastY = e.touches[0].clientY;
    }, { passive: true });
    
    document.addEventListener('touchmove', (e) => {
        const currentY = e.touches[0].clientY;
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        
        if (scrollTop === 0 && currentY > lastY) {
            // Usuario está arrastrando hacia abajo en el tope
            e.preventDefault();
        }
        
        lastY = currentY;
    }, { passive: false });
}

// ==========================================
// SERVICE WORKER (PWA)
// ==========================================

function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js')
            .then(registration => {
                console.log('Service Worker registrado:', registration);
            })
            .catch(error => {
                console.log('Error al registrar Service Worker:', error);
            });
    }
}

// ==========================================
// INSTALACIÓN DE PWA
// ==========================================

let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    
    // Mostrar toast sugiriendo instalación (opcional)
    setTimeout(() => {
        showToast('💡 Instala la app en tu pantalla de inicio');
    }, 3000);
});

window.addEventListener('appinstalled', () => {
    console.log('PWA instalada');
    deferredPrompt = null;
});
