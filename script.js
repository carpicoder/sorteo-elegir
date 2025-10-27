// Variables globales
let participantes = [];
let ganadores = [];
let cantidadGanadores = 1;
let sorteando = false;

// Cargar datos al iniciar
window.addEventListener('DOMContentLoaded', () => {
    cargarDatos();
    actualizarUI();
});

// Cargar datos del localStorage
function cargarDatos() {
    // Cargar cantidad de ganadores
    const cantidadGuardada = localStorage.getItem('cantidadGanadores');
    if (cantidadGuardada) {
        cantidadGanadores = parseInt(cantidadGuardada);
    }
    
    // Cargar participantes
    const participantesGuardados = localStorage.getItem('participantes');
    if (participantesGuardados) {
        document.getElementById('participantes').value = participantesGuardados;
        participantes = procesarParticipantes(participantesGuardados);
    }
}

// Actualizar UI con los datos cargados
function actualizarUI() {
    document.getElementById('cantidad-ganadores').textContent = cantidadGanadores;
    document.getElementById('total-participantes').textContent = participantes.length;
}

// Guardar participantes
function guardarParticipantes() {
    const textarea = document.getElementById('participantes');
    const texto = textarea.value.trim();
    
    if (!texto) {
        alert('❌ Por favor ingresa al menos un participante');
        return;
    }
    
    participantes = procesarParticipantes(texto);
    
    if (participantes.length === 0) {
        alert('❌ No se encontraron participantes válidos');
        return;
    }
    
    localStorage.setItem('participantes', texto);
    actualizarUI();
    
    // Mostrar mensaje de éxito
    mostrarMensajeTemporal('✅ Participantes guardados correctamente');
}

// Procesar texto de participantes
function procesarParticipantes(texto) {
    const lineas = texto.split('\n');
    const usuarios = [];
    
    lineas.forEach(linea => {
        const limpia = linea.trim();
        if (limpia) {
            // Agregar @ si no lo tiene
            const usuario = limpia.startsWith('@') ? limpia : '@' + limpia;
            usuarios.push(usuario);
        }
    });
    
    return usuarios;
}

// Iniciar sorteo
async function iniciarSorteo() {
    if (sorteando) return;
    
    // Validaciones
    if (participantes.length === 0) {
        alert('❌ No hay participantes. Por favor carga los participantes primero.');
        return;
    }
    
    if (cantidadGanadores > participantes.length) {
        alert(`❌ No hay suficientes participantes. Tienes ${participantes.length} participantes y necesitas al menos ${cantidadGanadores}.`);
        return;
    }
    
    // Limpiar ganadores anteriores
    ganadores = [];
    document.getElementById('ganadores-lista').innerHTML = '';
    
    sorteando = true;
    const btnSortear = document.getElementById('btn-sortear');
    btnSortear.disabled = true;
    btnSortear.textContent = '🎲 Sorteando...';
    
    // Realizar sorteos
    for (let i = 0; i < cantidadGanadores; i++) {
        await realizarSorteoIndividual(i + 1);
        // Pausa entre ganadores
        if (i < cantidadGanadores - 1) {
            await sleep(1000);
        }
    }
    
    sorteando = false;
    btnSortear.disabled = false;
    btnSortear.textContent = '🎲 Iniciar Sorteo';
    
    mostrarMensajeTemporal('🎉 ¡Sorteo completado!');
}

// Realizar un sorteo individual
async function realizarSorteoIndividual(numeroGanador) {
    const display = document.getElementById('sorteo-display');
    const usuarioActual = document.getElementById('usuario-actual');
    
    display.classList.add('sorteando');
    
    // Verificar si hay ganadores predefinidos
    const ganadoresPredefinidos = localStorage.getItem('ganadoresPredefinidos');
    let ganadorFinal;
    
    if (ganadoresPredefinidos) {
        // Usar ganadores predefinidos
        const listaGanadores = procesarParticipantes(ganadoresPredefinidos);
        ganadorFinal = listaGanadores[numeroGanador - 1] || listaGanadores[0];
    } else {
        // Crear copia de participantes disponibles (excluyendo ganadores ya mostrados)
        const disponibles = participantes.filter(p => !ganadores.includes(p));
        ganadorFinal = disponibles[Math.floor(Math.random() * disponibles.length)];
    }
    
    // Animación rápida (mostrar usuarios pasando)
    const duracionAnimacion = 3000; // 3 segundos
    const intervalo = 50; // Cambiar cada 50ms
    const iteraciones = duracionAnimacion / intervalo;
    
    for (let i = 0; i < iteraciones; i++) {
        const usuarioAleatorio = participantes[Math.floor(Math.random() * participantes.length)];
        usuarioActual.querySelector('.username').textContent = usuarioAleatorio;
        await sleep(intervalo);
    }
    
    ganadores.push(ganadorFinal);
    
    // Mostrar ganador con animación más lenta
    for (let i = 0; i < 5; i++) {
        usuarioActual.querySelector('.username').textContent = ganadorFinal;
        await sleep(200);
    }
    
    display.classList.remove('sorteando');
    
    // Agregar ganador a la lista
    agregarGanadorALista(numeroGanador, ganadorFinal);
}

// Agregar ganador a la lista visual
function agregarGanadorALista(numero, usuario) {
    const lista = document.getElementById('ganadores-lista');
    
    const ganadorDiv = document.createElement('div');
    ganadorDiv.className = 'ganador-item';
    ganadorDiv.innerHTML = `
        <div class="numero"><i class="bi bi-trophy-fill"></i></div>
        <div class="username-ganador">${usuario}</div>
    `;
    
    lista.appendChild(ganadorDiv);
}

// Función auxiliar para pausas
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Mostrar mensaje temporal
function mostrarMensajeTemporal(mensaje) {
    const usuarioActual = document.getElementById('usuario-actual');
    const textoOriginal = usuarioActual.querySelector('.username').textContent;
    
    usuarioActual.querySelector('.username').textContent = mensaje;
    
    setTimeout(() => {
        if (!sorteando) {
            usuarioActual.querySelector('.username').textContent = '@esperando...';
        }
    }, 2000);
}

