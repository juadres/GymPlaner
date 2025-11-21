// URL de nuestro backend
const API_URL = 'http://localhost:8080/api/rutinas';

// Estado global de la aplicación
let estado = {
    modoOscuro: true
};

// Elementos del DOM
const elementos = {
    themeToggle: document.getElementById('themeToggle'),
    userInfo: document.getElementById('userInfo'),
    seccionMisRutinas: document.getElementById('seccionMisRutinas'),
    listaMisRutinas: document.getElementById('listaMisRutinas'),
    sinMisRutinas: document.getElementById('sinMisRutinas')
};

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 GymPlanner Frontend inicializado');
    
    // Verificar autenticación
    const usuario = localStorage.getItem('usuario');
    if (!usuario) {
        window.location.href = '/login.html';
        return;
    }
    
    inicializarEventListeners();
    cargarPreferenciaModo();
    actualizarUIUsuario();
});

// Configurar event listeners
function inicializarEventListeners() {
    // Tema
    elementos.themeToggle.addEventListener('click', toggleModoOscuro);
    
    // Navegación entre secciones
    document.getElementById('btnInicio').addEventListener('click', () => mostrarSeccion('bienvenida'));
    document.getElementById('btnMisRutinas').addEventListener('click', () => mostrarSeccion('misRutinas'));
    document.getElementById('btnRutinasPredefinidas').addEventListener('click', () => mostrarSeccion('rutinasPredefinidas'));
    document.getElementById('btnProgreso').addEventListener('click', () => mostrarSeccion('progreso'));
    document.getElementById('btnCalculadora').addEventListener('click', () => mostrarSeccion('calculadora'));
    document.getElementById('btnNutricion').addEventListener('click', () => mostrarSeccion('nutricion'));
    
    // NUEVOS EVENT LISTENERS PARA LAS NUEVAS SECCIONES
    document.getElementById('btnCalculadoraCalorias').addEventListener('click', () => mostrarSeccion('calculadoraCalorias'));
    document.getElementById('btnAsistenteIA').addEventListener('click', () => mostrarSeccion('asistenteIA'));
}

// Sistema de modo oscuro/claro
function toggleModoOscuro() {
    estado.modoOscuro = !estado.modoOscuro;
    aplicarModoOscuro();
}

function aplicarModoOscuro() {
    if (estado.modoOscuro) {
        document.body.classList.remove('modo-claro');
        elementos.themeToggle.innerHTML = '☀️';
        localStorage.setItem('modoOscuro', 'true');
    } else {
        document.body.classList.add('modo-claro');
        elementos.themeToggle.innerHTML = '🌙';
        localStorage.setItem('modoOscuro', 'false');
    }
}

function cargarPreferenciaModo() {
    const preferencia = localStorage.getItem('modoOscuro');
    if (preferencia !== null) {
        estado.modoOscuro = preferencia === 'true';
    }
    aplicarModoOscuro();
}

// Actualizar UI con información del usuario
function actualizarUIUsuario() {
    const usuario = JSON.parse(localStorage.getItem('usuario'));
    if (usuario && elementos.userInfo) {
        elementos.userInfo.innerHTML = `
            <div class="user-avatar">${usuario.nombre.charAt(0).toUpperCase()}</div>
            <span>Hola, ${usuario.nombre}</span>
            <button class="btn-logout" onclick="cerrarSesion()">Cerrar Sesión</button>
        `;
    }
}

// Cerrar sesión
function cerrarSesion() {
    localStorage.removeItem('usuario');
    window.location.href = '/login.html';
}

// Sistema de notificaciones
function mostrarNotificacion(mensaje, tipo = 'success') {
    const notificacion = document.createElement('div');
    notificacion.className = `notificacion ${tipo === 'error' ? 'notificacion-error' : ''}`;
    notificacion.innerHTML = `
        <div class="notificacion-contenido">
            <span class="notificacion-icono">${tipo === 'success' ? '✅' : '❌'}</span>
            <span class="notificacion-mensaje">${mensaje}</span>
            <button class="notificacion-cerrar" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `;
    
    document.body.appendChild(notificacion);
    
    setTimeout(() => {
        if (notificacion.parentElement) {
            notificacion.remove();
        }
    }, 5000);
}

// ===== SISTEMA DE NAVEGACIÓN ENTRE SECCIONES =====
function mostrarSeccion(nombreSeccion) {
    // Ocultar todas las secciones primero
    const secciones = [
        'seccionBienvenida',
        'seccionMisRutinas',
        'seccionRutinasPredefinidas', 
        'seccionProgreso',
        'seccionCalculadora',
        'seccionNutricion',
        'seccionCalculadoraCalorias', // NUEVA SECCIÓN
        'seccionAsistenteIA' // NUEVA SECCIÓN
    ];
    
    secciones.forEach(seccionId => {
        const elemento = document.getElementById(seccionId);
        if (elemento) {
            elemento.classList.add('seccion-oculta');
            elemento.classList.remove('seccion-activa');
        }
    });
    
    // Mostrar la sección solicitada
    let seccionAMostrar;
    switch(nombreSeccion) {
        case 'bienvenida':
            seccionAMostrar = document.getElementById('seccionBienvenida');
            break;
        case 'misRutinas':
            seccionAMostrar = document.getElementById('seccionMisRutinas');
            cargarMisRutinas();
            break;
        case 'rutinasPredefinidas':
            seccionAMostrar = document.getElementById('seccionRutinasPredefinidas');
            mostrarSelectorNiveles();
            break;
        case 'progreso':
            seccionAMostrar = document.getElementById('seccionProgreso');
            if (window.progresoManager) {
                progresoManager.cargarProgresoUsuario();
            }
            break;
        case 'calculadora':
            seccionAMostrar = document.getElementById('seccionCalculadora');
            break;
        case 'nutricion':
            seccionAMostrar = document.getElementById('seccionNutricion');
            break;
        case 'calculadoraCalorias': // NUEVO CASO
            seccionAMostrar = document.getElementById('seccionCalculadoraCalorias');
            break;
        case 'asistenteIA': // NUEVO CASO
            seccionAMostrar = document.getElementById('seccionAsistenteIA');
            break;
        default:
            seccionAMostrar = document.getElementById('seccionBienvenida');
    }
    
    if (seccionAMostrar) {
        seccionAMostrar.classList.remove('seccion-oculta');
        seccionAMostrar.classList.add('seccion-activa');
    }
    
    // Actualizar botones de navegación activos
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    const botonActivo = document.getElementById(`btn${nombreSeccion.charAt(0).toUpperCase() + nombreSeccion.slice(1)}`);
    if (botonActivo) {
        botonActivo.classList.add('active');
    }
    
    console.log(`📍 Navegando a sección: ${nombreSeccion}`);
}

// ===== FUNCIONES PARA RUTINAS PREDEFINIDAS =====
function mostrarSelectorNiveles() {
    document.getElementById('rutinasFiltradas').style.display = 'none';
    document.querySelector('.niveles-container').style.display = 'grid';
}

function filtrarPorNivel(nivel) {
    // Ocultar selector de niveles y mostrar rutinas filtradas
    document.querySelector('.niveles-container').style.display = 'none';
    document.getElementById('rutinasFiltradas').style.display = 'block';
    
    // Actualizar título
    const nivelTexto = nivel === 'PRINCIPIANTE' ? 'Principiantes' : 
                      nivel === 'INTERMEDIO' ? 'Intermedios' : 'Avanzados';
    document.getElementById('nivelSeleccionado').textContent = nivelTexto;
    
    // Cargar rutinas del nivel seleccionado
    if (window.rutinasPredefinidasManager) {
        window.rutinasPredefinidasManager.cargarRutinasPorNivel(nivel);
    } else {
        console.warn('rutinasPredefinidasManager no está disponible');
        mostrarNotificacion('Error al cargar rutinas', 'error');
    }
}

// ===== FUNCIONES PARA MIS RUTINAS =====
async function cargarMisRutinas() {
    try {
        const usuario = JSON.parse(localStorage.getItem('usuario'));
        if (!usuario || !usuario.id) {
            console.error('Usuario no válido o sin ID');
            elementos.sinMisRutinas.style.display = 'block';
            elementos.listaMisRutinas.innerHTML = '';
            return;
        }

        console.log('📍📍📍 Cargando rutinas para usuario ID:', usuario.id);
        
        const response = await fetch(API_URL, {
            headers: {
                'userId': usuario.id
            }
        });
        
        if (!response.ok) {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }
        
        const rutinas = await response.json();
        console.log('📍📍📍 Rutinas obtenidas del backend:', rutinas);
        console.log('📍📍📍 Número de rutinas:', rutinas.length);
        
        mostrarMisRutinas(rutinas);
        
    } catch (error) {
        console.error('❌❌❌ Error al cargar mis rutinas:', error);
        mostrarNotificacion('No se pudieron cargar tus rutinas', 'error');
        elementos.sinMisRutinas.style.display = 'block';
        elementos.listaMisRutinas.innerHTML = '';
    }
}

function mostrarMisRutinas(rutinas) {
    if (!rutinas || rutinas.length === 0) {
        elementos.listaMisRutinas.innerHTML = '';
        elementos.sinMisRutinas.style.display = 'block';
        console.log('📍 No hay rutinas para mostrar');
        return;
    }
    
    elementos.sinMisRutinas.style.display = 'none';
    
    elementos.listaMisRutinas.innerHTML = rutinas.map(rutina => {
        const rutinaId = rutina.id;
        const rutinaNombre = rutina.nombre;
        const rutinaDescripcion = rutina.descripcion;
        const rutinaDuracion = rutina.duracionMinutos;
        const rutinaDias = rutina.diasSemana;
        const rutinaEjercicios = rutina.ejercicios;
        const rutinaTipo = rutina.tipo;
        const rutinaCreadoEn = rutina.creadoEn;
        
        return `
        <div class="rutina-card" data-id="${rutinaId}">
            <div class="rutina-header">
                <h3>${escaparHTML(rutinaNombre)}</h3>
                ${rutinaTipo === 'PREDEFINIDA' ? '<span class="badge-predefinida">Predefinida</span>' : ''}
            </div>
            <p>${rutinaDescripcion ? escaparHTML(rutinaDescripcion) : '<em style="color: var(--text-secondary);">Sin descripción</em>'}</p>
            <div class="rutina-info">
                ${rutinaDuracion ? `<span>⏱️ ${rutinaDuracion} min</span>` : ''}
                ${rutinaDias ? `<span>📅 ${rutinaDias} días/semana</span>` : ''}
                <span>📅 Asignada: ${formatearFecha(rutinaCreadoEn)}</span>
            </div>
            ${rutinaEjercicios ? `
            <div class="rutina-ejercicios">
                <h4>📝 Ejercicios:</h4>
                <p>${rutinaEjercicios.length > 100 ? rutinaEjercicios.substring(0, 100) + '...' : rutinaEjercicios}</p>
            </div>
            ` : ''}
            <div class="rutina-actions">
                <button class="btn-eliminar" onclick="eliminarMiRutina(${rutinaId})">🗑️ Eliminar</button>
            </div>
        </div>
        `;
    }).join('');
    
    console.log('📍 Rutinas mostradas:', rutinas.length);
}

async function eliminarMiRutina(id) {
    if (!confirm('¿Estás seguro de que quieres eliminar esta rutina?')) {
        return;
    }
    
    try {
        const usuario = JSON.parse(localStorage.getItem('usuario'));
        
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE',
            headers: {
                'userId': usuario.id
            }
        });
        
        if (response.ok) {
            await cargarMisRutinas();
            mostrarNotificacion('Rutina eliminada correctamente', 'success');
        } else {
            const errorData = await response.json();
            throw new Error(errorData.error || `Error ${response.status}`);
        }
    } catch (error) {
        console.error('❌ Error al eliminar rutina:', error);
        mostrarNotificacion('Error al eliminar la rutina: ' + error.message, 'error');
    }
}

// ===== CALCULADORA IMC =====
document.addEventListener('DOMContentLoaded', function() {
    const btnCalcularIMC = document.getElementById('btnCalcularIMC');
    if (btnCalcularIMC) {
        btnCalcularIMC.addEventListener('click', calcularIMC);
    }
    
    // Agregar soporte para Enter key
    const pesoInput = document.getElementById('peso');
    const alturaInput = document.getElementById('altura');
    
    if (pesoInput && alturaInput) {
        pesoInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                calcularIMC();
            }
        });
        
        alturaInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                calcularIMC();
            }
        });
    }
});

async function calcularIMC() {
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);
    const resultadoIMC = document.getElementById('resultadoIMC');
    const textoIMC = document.getElementById('textoIMC');
    const categoriaIMC = document.getElementById('categoriaIMC');
    const recomendacionIMC = document.getElementById('recomendacionIMC');
    
    // Validaciones
    if (!peso || !altura || peso <= 0 || altura <= 0) {
        mostrarNotificacion('❌ Por favor ingresa peso y altura válidos', 'error');
        return;
    }

    if (peso < 30 || peso > 300) {
        mostrarNotificacion('❌ El peso debe estar entre 30kg y 300kg', 'error');
        return;
    }

    if (altura < 1.00 || altura > 2.50) {
        mostrarNotificacion('❌ La altura debe estar entre 1.00m y 2.50m', 'error');
        return;
    }
    
    try {
        const usuario = JSON.parse(localStorage.getItem('usuario'));
        
        const response = await fetch('/api/calculadora/imc', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'userId': usuario.id
            },
            body: JSON.stringify({ peso, altura })
        });
        
        if (!response.ok) {
            throw new Error(`Error ${response.status}`);
        }
        
        const resultado = await response.json();
        
        // Mostrar resultados
        textoIMC.textContent = `Tu IMC es: ${resultado.imc}`;
        categoriaIMC.textContent = `Categoría: ${resultado.categoria}`;
        recomendacionIMC.textContent = `Recomendación: ${resultado.recomendacion}`;
        
        // Aplicar color según categoría
        aplicarColorCategoriaIMC(resultado.categoria);
        
        resultadoIMC.style.display = 'block';
        
        // ✅ NUEVO: Mostrar mensaje si se guardó en progreso
        if (resultado.guardadoEnProgreso) {
            mostrarNotificacion('📊 Mediciones guardadas en tu historial de progreso', 'success');
        }
        
    } catch (error) {
        console.error('Error al calcular IMC:', error);
        // Fallback: calcular localmente si la API falla
        calcularIMCLocal(peso, altura);
    }
}

function calcularIMCLocal(peso, altura) {
    const imc = peso / (altura * altura);
    const categoria = determinarCategoriaIMC(imc);
    const recomendacion = generarRecomendacionIMC(categoria);
    
    const textoIMC = document.getElementById('textoIMC');
    const categoriaIMC = document.getElementById('categoriaIMC');
    const recomendacionIMC = document.getElementById('recomendacionIMC');
    const resultadoIMC = document.getElementById('resultadoIMC');
    
    textoIMC.textContent = `Tu IMC es: ${imc.toFixed(2)}`;
    categoriaIMC.textContent = `Categoría: ${categoria}`;
    recomendacionIMC.textContent = `Recomendación: ${recomendacion}`;
    
    aplicarColorCategoriaIMC(categoria);
    resultadoIMC.style.display = 'block';
    
    mostrarNotificacion('📊 IMC calculado localmente', 'success');
}

function determinarCategoriaIMC(imc) {
    if (imc < 18.5) return 'Bajo peso';
    if (imc < 24.9) return 'Peso normal';
    if (imc < 29.9) return 'Sobrepeso';
    if (imc < 34.9) return 'Obesidad grado I';
    if (imc < 39.9) return 'Obesidad grado II';
    return 'Obesidad grado III';
}

function generarRecomendacionIMC(categoria) {
    switch (categoria) {
        case 'Bajo peso':
            return 'Consulta con un nutricionista para ganar peso de forma saludable. Enfócate en ejercicios de fuerza y consume calorías de calidad.';
        case 'Peso normal':
            return '¡Excelente! Mantén tus hábitos saludables. Puedes enfocarte en tus objetivos específicos (fuerza, resistencia, tonificación).';
        case 'Sobrepeso':
            return 'Combina ejercicio cardiovascular con entrenamiento de fuerza. Consulta con un nutricionista para un plan alimenticio balanceado.';
        case 'Obesidad grado I':
            return 'Recomendamos consultar con médico y nutricionista. Comienza con ejercicios de bajo impacto como caminar, nadar o ciclismo.';
        case 'Obesidad grado II':
            return 'Consulta con profesionales de la salud. Ejercicios supervisados y plan nutricional personalizado son esenciales para tu salud.';
        case 'Obesidad grado III':
            return 'Atención médica especializada requerida. El ejercicio debe ser supervisado por profesionales. Enfócate en mejorar tu salud.';
        default:
            return 'Consulta con un profesional de la salud para evaluación personalizada.';
    }
}

function aplicarColorCategoriaIMC(categoria) {
    const colores = {
        'Bajo peso': '#F59E0B',
        'Peso normal': '#10B981',
        'Sobrepeso': '#F59E0B',
        'Obesidad grado I': '#EF4444',
        'Obesidad grado II': '#DC2626',
        'Obesidad grado III': '#991B1B'
    };

    const color = colores[categoria] || '#6B7280';
    const categoriaElement = document.getElementById('categoriaIMC');
    const textoElement = document.getElementById('textoIMC');
    
    if (categoriaElement) categoriaElement.style.color = color;
    if (textoElement) textoElement.style.color = color;
}

// ===== NUTRICIÓN =====
function mostrarConsejosNutricion() {
    console.log('📍 Mostrando consejos de nutrición');
}

// Utilidades
function escaparHTML(texto) {
    if (!texto) return '';
    const div = document.createElement('div');
    div.textContent = texto;
    return div.innerHTML;
}

function formatearFecha(fechaString) {
    try {
        const fecha = new Date(fechaString);
        return fecha.toLocaleDateString('es-ES', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    } catch (error) {
        console.error('Error formateando fecha:', error);
        return 'Fecha no disponible';
    }
}

// Funciones globales para HTML
window.mostrarSeccion = mostrarSeccion;
window.filtrarPorNivel = filtrarPorNivel;
window.mostrarSelectorNiveles = mostrarSelectorNiveles;
window.eliminarMiRutina = eliminarMiRutina;
window.cerrarSesion = cerrarSesion;
window.mostrarNotificacion = mostrarNotificacion;
window.calcularIMC = calcularIMC;
window.mostrarConsejosNutricion = mostrarConsejosNutricion;

// Inicializar managers cuando estén disponibles
document.addEventListener('DOMContentLoaded', function() {
    if (window.calculadoraManager) {
        setTimeout(() => {
            window.calculadoraManager.inicializar();
        }, 100);
    }
    
    if (window.rutinasPredefinidasManager) {
        setTimeout(() => {
            window.rutinasPredefinidasManager.inicializar();
        }, 100);
    }
});