// Script.js - Funcionalidades generales de YIORESUELVO

// Navegación responsive (para móviles)
document.addEventListener('DOMContentLoaded', function() {
    // Agregar funcionalidad de menú hamburguesa si es necesario
    const navMenu = document.querySelector('.nav-menu');
    
    // Animaciones suaves al hacer scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observar elementos con clase 'fade-in'
    document.querySelectorAll('.about-card, .delito-card, .step').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Función para validar formularios
function validarFormulario(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    let valido = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = 'var(--danger-color)';
            valido = false;
        } else {
            input.style.borderColor = 'var(--border)';
        }
    });
    
    return valido;
}

// Función para formatear fechas
function formatearFecha(fecha) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(fecha).toLocaleDateString('es-CO', options);
}

// Función para generar código de caso único
function generarCodigoCaso() {
    const prefijo = 'YR';
    const numero = Math.floor(Math.random() * 900000) + 100000;
    return `${prefijo}-${numero}`;
}

// Función para validar email
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Función para validar teléfono colombiano
function validarTelefono(telefono) {
    const regex = /^3\d{9}$/; // Formato: 3001234567
    return regex.test(telefono.replace(/\s/g, ''));
}

// Función para mostrar notificaciones
function mostrarNotificacion(mensaje, tipo = 'success') {
    const notificacion = document.createElement('div');
    notificacion.className = `alert alert-${tipo}`;
    notificacion.style.position = 'fixed';
    notificacion.style.top = '20px';
    notificacion.style.right = '20px';
    notificacion.style.zIndex = '9999';
    notificacion.style.minWidth = '300px';
    notificacion.textContent = mensaje;
    
    document.body.appendChild(notificacion);
    
    setTimeout(() => {
        notificacion.style.opacity = '0';
        notificacion.style.transition = 'opacity 0.5s';
        setTimeout(() => notificacion.remove(), 500);
    }, 3000);
}

// Función para simular envío de email
function enviarEmail(destinatario, asunto, mensaje) {
    console.log('=== EMAIL ENVIADO ===');
    console.log('Para:', destinatario);
    console.log('Asunto:', asunto);
    console.log('Mensaje:', mensaje);
    console.log('====================');
    return true;
}

// Función para cargar estadísticas del dashboard
function cargarEstadisticas() {
    const casos = JSON.parse(localStorage.getItem('casos')) || [];
    
    return {
        total: casos.length,
        pendientes: casos.filter(c => c.estado === 'Pendiente de respuesta').length,
        activos: casos.filter(c => c.estado === 'En conciliación').length,
        resueltos: casos.filter(c => c.estado === 'Resuelto').length
    };
}

// Función para agregar caso de ejemplo (para demostración)
function agregarCasoEjemplo() {
    const casoEjemplo = {
        codigo: 'YR-123456',
        nombre: 'Usuario Demo',
        email: 'demo@ejemplo.com',
        tipoDelito: 'phishing',
        fecha: '2025-01-15',
        descripcion: 'Recibí un mensaje fraudulento de mi banco solicitando actualizar datos. Ingresé mi información y posteriormente me robaron $2,500,000 de mi cuenta. Tengo capturas del mensaje falso y del extracto bancario.',
        estado: 'En conciliación',
        fechaRegistro: '2025-01-20'
    };
    
    let casos = JSON.parse(localStorage.getItem('casos')) || [];
    
    // Verificar si ya existe
    const existe = casos.some(c => c.codigo === casoEjemplo.codigo);
    if (!existe) {
        casos.push(casoEjemplo);
        localStorage.setItem('casos', JSON.stringify(casos));
        mostrarNotificacion('Caso de ejemplo agregado exitosamente', 'success');
    } else {
        mostrarNotificacion('El caso de ejemplo ya existe', 'info');
    }
}

// Función para limpiar todos los casos (útil para demos)
function limpiarCasos() {
    if (confirm('¿Estás seguro de que quieres eliminar todos los casos? Esta acción no se puede deshacer.')) {
        localStorage.removeItem('casos');
        mostrarNotificacion('Todos los casos han sido eliminados', 'success');
        
        // Recargar página si estamos en el dashboard
        if (window.location.pathname.includes('dashboard.html')) {
            location.reload();
        }
    }
}

// Función para exportar casos a JSON (útil para respaldo)
function exportarCasos() {
    const casos = JSON.parse(localStorage.getItem('casos')) || [];
    const dataStr = JSON.stringify(casos, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = 'yioresuelvo_casos_' + new Date().toISOString().split('T')[0] + '.json';
    link.click();
    
    mostrarNotificacion('Casos exportados exitosamente', 'success');
}

// Consola de administración (solo para desarrollo)
console.log('%c🔧 YIORESUELVO - Consola de Desarrollo', 'color: #1e3a8a; font-size: 16px; font-weight: bold;');
console.log('Comandos disponibles:');
console.log('- agregarCasoEjemplo() : Agrega un caso de demostración');
console.log('- limpiarCasos() : Elimina todos los casos');
console.log('- exportarCasos() : Descarga los casos en formato JSON');
console.log('- cargarEstadisticas() : Muestra estadísticas de casos');

// Event listeners globales
document.addEventListener('DOMContentLoaded', function() {
    // Agregar smooth scroll a todos los enlaces internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Validación en tiempo real para inputs de teléfono
    document.querySelectorAll('input[type="tel"]').forEach(input => {
        input.addEventListener('input', function(e) {
            // Permitir solo números
            this.value = this.value.replace(/\D/g, '');
            
            // Limitar a 10 dígitos
            if (this.value.length > 10) {
                this.value = this.value.slice(0, 10);
            }
        });
    });
    
    // Validación en tiempo real para inputs de email
    document.querySelectorAll('input[type="email"]').forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value && !validarEmail(this.value)) {
                this.style.borderColor = 'var(--danger-color)';
                mostrarNotificacion('Por favor ingresa un email válido', 'info');
            } else {
                this.style.borderColor = 'var(--border)';
            }
        });
    });
});