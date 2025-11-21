// js/apis-ui.js
// Función para calcular calorías
async function calcularCalorias() {
    const edad = parseInt(document.getElementById('edadUsuario').value);
    const peso = parseFloat(document.getElementById('pesoUsuario').value);
    const altura = parseInt(document.getElementById('alturaUsuario').value);
    const genero = document.getElementById('generoUsuario').value;
    const objetivo = document.getElementById('objetivoUsuario').value;
    const actividad = document.getElementById('nivelActividad').value;

    if (!edad || !peso || !altura) {
        alert('Por favor completa todos los campos');
        return;
    }

    const resultado = gymAPIs.calcularCaloriasDiarias(edad, peso, altura, genero, objetivo, actividad);
    
    mostrarResultadoCalorias(resultado, objetivo);
}

function mostrarResultadoCalorias(resultado, objetivo) {
    const contenedor = document.getElementById('resultadoCalorias');
    const objetivosTexto = {
        'perder': 'Pérdida de peso',
        'mantener': 'Mantenimiento',
        'ganar': 'Aumento muscular'
    };

    contenedor.innerHTML = `
        <div class="resultado-header">
            <h3>🎯 Tu Plan de Nutrición</h3>
            <p>Objetivo: <strong>${objetivosTexto[objetivo]}</strong></p>
        </div>
        
        <div class="calorias-grid">
            <div class="caloria-card">
                <div class="caloria-valor">${resultado.objetivo}</div>
                <div class="caloria-label">Calorías/día</div>
                <small>Para tu objetivo</small>
            </div>
            
            <div class="caloria-card">
                <div class="caloria-valor">${resultado.mantenimiento}</div>
                <div class="caloria-label">Mantenimiento</div>
                <small>Calorías para mantener peso</small>
            </div>
        </div>
        
        <div class="macros-container">
            <h4>📊 Distribución de Macronutrientes</h4>
            <div class="macros-grid">
                <div class="macro-card proteina">
                    <h5>🍗 Proteínas</h5>
                    <div class="macro-cantidad">${Math.round(resultado.peso * 1.8)}g</div>
                    <small>${resultado.proteinas} calorías</small>
                </div>
                
                <div class="macro-card carbohidratos">
                    <h5>🍚 Carbohidratos</h5>
                    <div class="macro-cantidad">${resultado.carbohidratos}g</div>
                    <small>${resultado.carbohidratos * 4} calorías</small>
                </div>
                
                <div class="macro-card grasas">
                    <h5>🥑 Grasas</h5>
                    <div class="macro-cantidad">${resultado.grasas}g</div>
                    <small>${resultado.grasas * 9} calorías</small>
                </div>
            </div>
        </div>
        
        <div class="recomendaciones">
            <h4>💡 Recomendaciones</h4>
            <ul>
                <li>Distribuye las comidas en 4-6 tiempos al día</li>
                <li>Consume proteína en cada comida principal</li>
                <li>Mantén hidratación constante (2-3L agua)</li>
                <li>Prioriza alimentos naturales sobre procesados</li>
            </ul>
        </div>
    `;
    
    contenedor.style.display = 'block';
}

// Función para el asistente IA
async function enviarPreguntaIA() {
    const input = document.getElementById('inputPregunta');
    const pregunta = input.value.trim();
    
    if (!pregunta) return;
    
    // Agregar mensaje del usuario
    agregarMensajeChat('usuario', pregunta);
    input.value = '';
    
    // Mostrar typing indicator
    const typingId = mostrarTypingIndicator();
    
    try {
        // Obtener datos del usuario si existen
        const datosUsuario = obtenerDatosUsuario();
        
        const respuesta = await gymAPIs.consultarAsistenteIA(pregunta, datosUsuario);
        
        // Remover typing y mostrar respuesta
        removerTypingIndicator(typingId);
        agregarMensajeChat('asistente', respuesta);
        
    } catch (error) {
        removerTypingIndicator(typingId);
        agregarMensajeChat('asistente', '⚠️ Lo siento, hubo un error. Intenta de nuevo.');
    }
}

function preguntaRapida(pregunta) {
    document.getElementById('inputPregunta').value = pregunta;
    enviarPreguntaIA();
}