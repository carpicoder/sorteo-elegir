// Cargar configuración al iniciar
window.addEventListener('DOMContentLoaded', () => {
    cargarConfiguracion();
    actualizarPreview();
    
    // Actualizar preview al escribir
    document.getElementById('ganadores-list').addEventListener('input', actualizarPreview);
});

// Cargar configuración guardada
function cargarConfiguracion() {
    const ganadoresGuardados = localStorage.getItem('ganadoresPredefinidos');
    if (ganadoresGuardados) {
        document.getElementById('ganadores-list').value = ganadoresGuardados;
    }
}

// Actualizar preview
function actualizarPreview() {
    const textarea = document.getElementById('ganadores-list');
    const texto = textarea.value.trim();
    const previewLista = document.getElementById('preview-lista');
    
    previewLista.innerHTML = '';
    
    if (!texto) {
        previewLista.innerHTML = '<p style="color: #94a3b8; text-align: center; padding: 20px;">No hay ganadores ingresados</p>';
        return;
    }
    
    const ganadores = procesarGanadores(texto);
    
    if (ganadores.length === 0) {
        previewLista.innerHTML = '<p style="color: #94a3b8; text-align: center; padding: 20px;">No hay ganadores válidos</p>';
        return;
    }
    
    ganadores.forEach((ganador, index) => {
        const item = document.createElement('div');
        item.className = 'preview-item';
        item.innerHTML = `
            <div style="display: flex; align-items: center; gap: 12px;">
                <div style="background: #8b5cf6; color: white; width: 32px; height: 32px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 14px;">${index + 1}</div>
                <span style="font-size: 16px; font-weight: 600;">${ganador}</span>
            </div>
        `;
        previewLista.appendChild(item);
    });
}

// Procesar texto de ganadores
function procesarGanadores(texto) {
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

// Guardar configuración
function guardarConfiguracion() {
    const textarea = document.getElementById('ganadores-list');
    const texto = textarea.value.trim();
    
    if (!texto) {
        mostrarMensaje('❌ Por favor ingresa al menos un ganador', 'error');
        return;
    }
    
    const ganadores = procesarGanadores(texto);
    
    if (ganadores.length === 0) {
        mostrarMensaje('❌ No se encontraron ganadores válidos', 'error');
        return;
    }
    
    // Guardar ganadores
    localStorage.setItem('ganadoresPredefinidos', texto);
    localStorage.setItem('cantidadGanadores', ganadores.length);
    
    mostrarMensaje(`✅ ${ganadores.length} ganador(es) guardado(s) correctamente`, 'success');
    
    // Redirigir a inicio después de 1.5 segundos
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}

// Mostrar mensaje
function mostrarMensaje(texto, tipo) {
    const mensaje = document.getElementById('message');
    mensaje.textContent = texto;
    mensaje.className = 'message ' + tipo;
    
    setTimeout(() => {
        mensaje.className = 'message';
    }, 3000);
}
