// rutinas-predefinidas.js - Extensión modular
class RutinasPredefinidasManager {
    constructor() {
        this.elementos = {
            seccion: document.getElementById('seccionRutinasPredefinidas'),
            lista: document.getElementById('listaRutinasPredefinidas')
        };
        this.rutinasCargadas = false;
    }

    inicializar() {
        const btnRutinasPredefinidas = document.getElementById('btnRutinasPredefinidas');
        if (btnRutinasPredefinidas) {
            btnRutinasPredefinidas.addEventListener('click', () => this.mostrarSeccion());
        }
    }

    async cargarRutinasPorNivel(nivel) {
    try {
        console.log(`📍 Cargando rutinas para nivel: ${nivel}`);
        
        if (this.elementos.lista) {
            this.elementos.lista.innerHTML = '<div class="loading">Cargando rutinas...</div>';
        }
        
        // ✅ PRIMERO ASEGURAR QUE HAY RUTINAS CARGADAS
        await this.asegurarRutinasCargadas();
        
        // LUEGO CARGAR LAS RUTINAS DEL NIVEL
        const response = await fetch(`/api/rutinas-predefinidas/nivel/${nivel}`);
        
        if (!response.ok) {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }
        
        const rutinasPredefinidas = await response.json();
        console.log(`📍 Rutinas recibidas: ${rutinasPredefinidas ? rutinasPredefinidas.length : 0}`);
        
        // ✅ SI NO HAY RUTINAS, MOSTRAR TEMPORALES
        if (!rutinasPredefinidas || rutinasPredefinidas.length === 0) {
            console.log('📍 No hay rutinas en BD, mostrando temporales');
            this.mostrarRutinasPredefinidasTemporales(nivel);
            return;
        }
        
        // ✅ ELIMINAR DUPLICADOS POR ID
        let rutinasUnicas = [];
        if (rutinasPredefinidas.length > 0) {
            const idsVistos = new Set();
            rutinasUnicas = rutinasPredefinidas.filter(rutina => {
                if (idsVistos.has(rutina.id)) {
                    console.warn(`⚠️ Eliminando duplicado: ID ${rutina.id}`);
                    return false;
                }
                idsVistos.add(rutina.id);
                return true;
            });
            
            if (rutinasPredefinidas.length !== rutinasUnicas.length) {
                console.warn(`⚠️ Se eliminaron ${rutinasPredefinidas.length - rutinasUnicas.length} duplicados`);
            }
        }
        
        this.mostrarRutinasPredefinidas(rutinasUnicas, nivel);
        
    } catch (error) {
        console.error('Error al cargar rutinas predefinidas:', error);
        this.mostrarRutinasPredefinidasTemporales(nivel);
    }
}

// ✅ NUEVO MÉTODO: Asegurar que las rutinas estén cargadas
async asegurarRutinasCargadas() {
    try {
        console.log('📍 Verificando si hay rutinas predefinidas...');
        
        // Primero verificar si ya existen rutinas
        const responseCheck = await fetch('/api/rutinas-predefinidas');
        const rutinasExistentes = await responseCheck.json();
        
        if (rutinasExistentes && rutinasExistentes.length >= 3) {
            console.log(`✅ Ya existen ${rutinasExistentes.length} rutinas predefinidas`);
            return;
        }
        
        console.log('📍 Cargando rutinas de ejemplo...');
        // Si no hay suficientes rutinas, cargar ejemplos
        const response = await fetch('/api/rutinas-predefinidas/cargar-ejemplos', { 
            method: 'POST' 
        });
        
        if (!response.ok) {
            console.warn('No se pudieron cargar rutinas de ejemplo');
        } else {
            const resultado = await response.json();
            console.log('✅ ' + resultado.mensaje);
        }
    } catch (error) {
        console.warn('Error al verificar/cargar rutinas de ejemplo:', error);
    }
}
    async cargarRutinasEjemplo() {
        try {
            const responseCheck = await fetch('/api/rutinas-predefinidas');
            const rutinasExistentes = await responseCheck.json();
            
            if (rutinasExistentes && rutinasExistentes.length >= 9) {
                console.log('✅ Ya existen rutinas predefinidas (' + rutinasExistentes.length + '), no es necesario cargar ejemplos');
                return;
            }
            
            console.log('📍 Cargando rutinas de ejemplo...');
            const response = await fetch('/api/rutinas-predefinidas/cargar-ejemplos', { 
                method: 'POST' 
            });
            
            if (!response.ok) {
                console.warn('No se pudieron cargar rutinas de ejemplo');
            } else {
                const resultado = await response.json();
                console.log('✅ ' + resultado.mensaje);
            }
        } catch (error) {
            console.warn('Error al verificar/cargar rutinas de ejemplo:', error);
        }
    }

    mostrarRutinasPredefinidas(rutinas, nivel) {
        if (!this.elementos.lista) {
            console.error('Elemento lista no encontrado');
            return;
        }
        
        if (!rutinas || rutinas.length === 0) {
            this.elementos.lista.innerHTML = `
                <div class="sin-contenido">
                    <div class="empty-state">
                        <div class="empty-icon">🤔</div>
                        <h3>No hay rutinas disponibles para ${nivel.toLowerCase()}</h3>
                        <p>Prueba con otro nivel o contacta al administrador.</p>
                        <button class="btn-primary" onclick="mostrarSelectorNiveles()">Cambiar Nivel</button>
                    </div>
                </div>
            `;
            return;
        }
        
        this.elementos.lista.innerHTML = rutinas.map(rutina => `
            <div class="rutina-card">
                <h3>${this.escaparHTML(rutina.nombre)}</h3>
                <p>${rutina.descripcion ? this.escaparHTML(rutina.descripcion) : '<em style="color: var(--text-secondary);">Sin descripción adicional</em>'}</p>
                <div class="rutina-info">
                    <span>🏋️ ${rutina.nivel}</span>
                    <span>📅 ${rutina.diasSemana} días/semana</span>
                    <span>⏱️ ${rutina.duracionMinutos} min/sesión</span>
                </div>
                ${rutina.ejercicios ? `
                <div class="rutina-ejercicios">
                    <h4>📝 Ejercicios:</h4>
                    <p>${this.formatearEjercicios(rutina.ejercicios)}</p>
                </div>
                ` : ''}
                <div class="rutina-actions">
                    <button class="btn-primary" onclick="rutinasPredefinidasManager.seleccionarRutina(${rutina.id})">
                        ✅ Usar esta rutina
                    </button>
                </div>
            </div>
        `).join('');
        
        console.log(`✅ Mostradas ${rutinas.length} rutinas para ${nivel}`);
    }

    mostrarRutinasPredefinidasTemporales(nivel) {
        const rutinasTemporales = this.generarRutinasTemporales(nivel);
        this.mostrarRutinasPredefinidas(rutinasTemporales, nivel);
    }

    generarRutinasTemporales(nivel) {
        const rutinasBase = {
            'PRINCIPIANTE': [
                { id: 1, nombre: "Full Body Principiante", descripcion: "Rutina completa para principiantes.", nivel: "PRINCIPIANTE", diasSemana: 3, duracionMinutos: 60, ejercicios: "Sentadillas, Press banca, Peso muerto" },
                { id: 2, nombre: "A/B Principiante", descripcion: "Alternancia entre entrenamientos.", nivel: "PRINCIPIANTE", diasSemana: 3, duracionMinutos: 45, ejercicios: "Día A: Sentadillas, Día B: Peso muerto" }
            ],
            'INTERMEDIO': [
                { id: 3, nombre: "Push/Pull/Legs", descripcion: "División clásica.", nivel: "INTERMEDIO", diasSemana: 4, duracionMinutos: 75, ejercicios: "Push, Pull, Legs" },
                { id: 4, nombre: "Torso/Pierna", descripcion: "División simple.", nivel: "INTERMEDIO", diasSemana: 4, duracionMinutos: 70, ejercicios: "Torso, Pierna" }
            ],
            'AVANZADO': [
                { id: 5, nombre: "Bro Split", descripcion: "División por grupos.", nivel: "AVANZADO", diasSemana: 5, duracionMinutos: 90, ejercicios: "Pecho, Espalda, Hombros" },
                { id: 6, nombre: "Fuerza e Hipertrofia", descripcion: "Combinación fuerza-volumen.", nivel: "AVANZADO", diasSemana: 5, duracionMinutos: 85, ejercicios: "Fuerza, Hipertrofia" }
            ]
        };
        return rutinasBase[nivel] || [];
    }

    formatearEjercicios(ejercicios) {
        return ejercicios && ejercicios.length > 100 ? ejercicios.substring(0, 100) + '...' : ejercicios;
    }

    async seleccionarRutina(id) {
        try {
            console.log(`📍 Seleccionando rutina ID: ${id}`);
            const usuario = JSON.parse(localStorage.getItem('usuario'));
            
            if (!usuario || !usuario.id) throw new Error('Usuario no identificado');
            
            const botones = document.querySelectorAll(`button[onclick*="seleccionarRutina(${id})"]`);
            botones.forEach(boton => {
                boton.disabled = true;
                boton.textContent = '🔄 Asignando...';
                boton.style.opacity = '0.7';
            });
            
            const response = await fetch(`/api/rutinas/desde-predefinida/${id}`, {
                method: 'POST',
                headers: { 'userId': usuario.id }
            });
            
            if (response.ok) {
                const rutinaCreada = await response.json();
                console.log('✅ Rutina creada:', rutinaCreada);
                mostrarNotificacion('✅ Rutina asignada correctamente', 'success');
                setTimeout(() => mostrarSeccion('misRutinas'), 1000);
            } else {
                const errorData = await response.json();
                if (errorData.error && errorData.error.includes('Ya tienes esta rutina')) {
                    mostrarNotificacion('ℹ️ Ya tienes esta rutina', 'info');
                    setTimeout(() => mostrarSeccion('misRutinas'), 1000);
                } else {
                    throw new Error(errorData.error || `Error ${response.status}`);
                }
            }
        } catch (error) {
            console.error('Error:', error);
            const botones = document.querySelectorAll(`button[onclick*="seleccionarRutina(${id})"]`);
            botones.forEach(boton => {
                boton.disabled = false;
                boton.textContent = '✅ Usar esta rutina';
                boton.style.opacity = '1';
            });
            mostrarNotificacion('❌ Error: ' + error.message, 'error');
        }
    }

    mostrarSeccion() {
        if (typeof mostrarSeccion === 'function') {
            mostrarSeccion('rutinasPredefinidas');
        }
    }

    escaparHTML(texto) {
        if (!texto) return '';
        const div = document.createElement('div');
        div.textContent = texto;
        return div.innerHTML;
    }
}

document.addEventListener('DOMContentLoaded', function() {
    window.rutinasPredefinidasManager = new RutinasPredefinidasManager();
    setTimeout(() => {
        if (window.rutinasPredefinidasManager) {
            window.rutinasPredefinidasManager.inicializar();
        }
    }, 100);
});