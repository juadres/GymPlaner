// Sistema de Progreso
class ProgresoManager {
    constructor() {
        this.API_URL = '/api/progreso';
    }
    
    async registrarProgreso(datosProgreso) {
        try {
            const usuario = JSON.parse(localStorage.getItem('usuario'));
            const response = await fetch(this.API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'userId': usuario.id
                },
                body: JSON.stringify(datosProgreso)
            });
            
            if (response.ok) {
                const progresoGuardado = await response.json();
                mostrarNotificacion('✅ Progreso registrado correctamente', 'success');
                this.cargarProgresoUsuario();
                document.getElementById('formProgreso').reset();
                // Establecer fecha actual por defecto
                document.getElementById('fechaProgreso').value = new Date().toISOString().split('T')[0];
                return progresoGuardado;
            } else {
                const error = await response.json();
                throw new Error(error.error);
            }
        } catch (error) {
            console.error('Error al registrar progreso:', error);
            mostrarNotificacion('❌ Error: ' + error.message, 'error');
        }
    }
    
    async cargarProgresoUsuario() {
        try {
            const usuario = JSON.parse(localStorage.getItem('usuario'));
            const response = await fetch(this.API_URL, {
                headers: {
                    'userId': usuario.id
                }
            });
            
            if (response.ok) {
                const progreso = await response.json();
                this.mostrarProgreso(progreso);
            } else {
                throw new Error('Error al cargar el progreso');
            }
        } catch (error) {
            console.error('Error al cargar progreso:', error);
            document.getElementById('sinProgreso').style.display = 'block';
            document.getElementById('listaProgreso').innerHTML = '';
        }
    }
    
    mostrarProgreso(progreso) {
        const listaProgreso = document.getElementById('listaProgreso');
        const sinProgreso = document.getElementById('sinProgreso');
        
        if (!progreso || progreso.length === 0) {
            listaProgreso.innerHTML = '';
            sinProgreso.style.display = 'block';
            return;
        }
        
        sinProgreso.style.display = 'none';
        
        listaProgreso.innerHTML = progreso.map(registro => `
            <div class="rutina-card">
                <div class="rutina-header">
                    <h3>📅 ${formatearFecha(registro.fechaRegistro)}</h3>
                    <div class="rutina-actions">
                        <button class="btn-eliminar" onclick="progresoManager.eliminarProgreso(${registro.id})">🗑️ Eliminar</button>
                    </div>
                </div>
                
                <div class="rutina-info">
                    ${registro.peso ? `<span>⚖️ ${registro.peso} kg</span>` : ''}
                    ${registro.altura ? `<span>📏 ${registro.altura} m</span>` : ''}
                    ${registro.porcentajeGrasa ? `<span>🔬 ${registro.porcentajeGrasa}% grasa</span>` : ''}
                </div>
                
                ${registro.pecho || registro.cintura ? `
                <div class="rutina-ejercicios">
                    <h4>📏 Medidas:</h4>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 0.5rem;">
                        ${registro.pecho ? `<div><strong>Pecho:</strong> ${registro.pecho}cm</div>` : ''}
                        ${registro.cintura ? `<div><strong>Cintura:</strong> ${registro.cintura}cm</div>` : ''}
                        ${registro.cadera ? `<div><strong>Cadera:</strong> ${registro.cadera}cm</div>` : ''}
                        ${registro.brazoIzquierdo ? `<div><strong>Brazo:</strong> ${registro.brazoIzquierdo}cm</div>` : ''}
                    </div>
                </div>
                ` : ''}
                
                ${registro.observaciones ? `
                <div class="rutina-ejercicios">
                    <h4>📝 Observaciones:</h4>
                    <p>${registro.observaciones}</p>
                </div>
                ` : ''}
            </div>
        `).join('');
    }
    
    async eliminarProgreso(id) {
        if (!confirm('¿Estás seguro de que quieres eliminar este registro de progreso?')) {
            return;
        }
        
        try {
            const usuario = JSON.parse(localStorage.getItem('usuario'));
            const response = await fetch(`${this.API_URL}/${id}`, {
                method: 'DELETE',
                headers: {
                    'userId': usuario.id
                }
            });
            
            if (response.ok) {
                mostrarNotificacion('✅ Registro eliminado correctamente', 'success');
                this.cargarProgresoUsuario();
            } else {
                throw new Error('Error al eliminar el registro');
            }
        } catch (error) {
            console.error('Error al eliminar progreso:', error);
            mostrarNotificacion('❌ Error al eliminar registro', 'error');
        }
    }
}

// Inicializar el manager de progreso
const progresoManager = new ProgresoManager();

// Event listener para el formulario
document.addEventListener('DOMContentLoaded', function() {
    const formProgreso = document.getElementById('formProgreso');
    if (formProgreso) {
        formProgreso.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const datosProgreso = {
                fechaRegistro: document.getElementById('fechaProgreso').value,
                peso: document.getElementById('pesoProgreso').value ? parseFloat(document.getElementById('pesoProgreso').value) : null,
                altura: document.getElementById('alturaProgreso').value ? parseFloat(document.getElementById('alturaProgreso').value) : null,
                porcentajeGrasa: document.getElementById('grasaProgreso').value ? parseFloat(document.getElementById('grasaProgreso').value) : null,
                pecho: document.getElementById('pechoProgreso').value ? parseFloat(document.getElementById('pechoProgreso').value) : null,
                cintura: document.getElementById('cinturaProgreso').value ? parseFloat(document.getElementById('cinturaProgreso').value) : null,
                cadera: document.getElementById('caderaProgreso').value ? parseFloat(document.getElementById('caderaProgreso').value) : null,
                brazoIzquierdo: document.getElementById('brazoProgreso').value ? parseFloat(document.getElementById('brazoProgreso').value) : null,
                brazoDerecho: document.getElementById('brazoProgreso').value ? parseFloat(document.getElementById('brazoProgreso').value) : null,
                observaciones: document.getElementById('observacionesProgreso').value
            };
            
            progresoManager.registrarProgreso(datosProgreso);
        });
        
        // Establecer fecha actual por defecto
        document.getElementById('fechaProgreso').value = new Date().toISOString().split('T')[0];
    }
});

// Hacer disponible globalmente
window.progresoManager = progresoManager;