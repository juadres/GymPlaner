// calculadora.js - Extensión modular
class CalculadoraManager {
    constructor() {
        this.elementos = {
            seccion: document.getElementById('seccionCalculadora'),
            peso: document.getElementById('peso'),
            altura: document.getElementById('altura'),
            resultado: document.getElementById('resultadoIMC'),
            textoIMC: document.getElementById('textoIMC'),
            categoriaIMC: document.getElementById('categoriaIMC'),
            recomendacionIMC: document.getElementById('recomendacionIMC')
        };
    }

    inicializar() {
        // Agregar event listeners
        const btnCalcular = document.getElementById('btnCalcularIMC');
        if (btnCalcular) {
            btnCalcular.addEventListener('click', () => this.calcularIMC());
        }
        
        // Agregar botón de navegación
        const btnCalculadora = document.getElementById('btnCalculadora');
        if (btnCalculadora) {
            btnCalculadora.addEventListener('click', () => this.mostrarSeccion());
        }

        // Enter key support
        if (this.elementos.peso && this.elementos.altura) {
            [this.elementos.peso, this.elementos.altura].forEach(input => {
                input.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') {
                        this.calcularIMC();
                    }
                });
            });
        }
    }

    async calcularIMC() {
        const peso = parseFloat(this.elementos.peso?.value);
        const altura = parseFloat(this.elementos.altura?.value);
        
        // Validaciones
        if (!peso || !altura || peso <= 0 || altura <= 0) {
            if (typeof mostrarNotificacion === 'function') {
                mostrarNotificacion('❌ Por favor ingresa peso y altura válidos', 'error');
            }
            return;
        }

        if (peso < 30 || peso > 300) {
            if (typeof mostrarNotificacion === 'function') {
                mostrarNotificacion('❌ El peso debe estar entre 30kg y 300kg', 'error');
            }
            return;
        }

        if (altura < 1.00 || altura > 2.50) {
            if (typeof mostrarNotificacion === 'function') {
                mostrarNotificacion('❌ La altura debe estar entre 1.00m y 2.50m', 'error');
            }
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
            this.elementos.textoIMC.textContent = `Tu IMC es: ${resultado.imc}`;
            this.elementos.categoriaIMC.textContent = `Categoría: ${resultado.categoria}`;
            this.elementos.recomendacionIMC.textContent = `Recomendación: ${resultado.recomendacion}`;
            
            // Aplicar color según categoría
            this.aplicarColorCategoria(resultado.categoria);
            
            this.elementos.resultado.style.display = 'block';
            
            // ✅ NUEVO: Mostrar mensaje si se guardó en progreso
            if (resultado.guardadoEnProgreso) {
                mostrarNotificacion('📊 Mediciones guardadas en tu historial de progreso', 'success');
            }
            
        } catch (error) {
            console.error('Error al calcular IMC:', error);
            
            // Fallback: calcular localmente si la API falla
            this.calcularIMCLocal(peso, altura);
        }
    }

    calcularIMCLocal(peso, altura) {
        const imc = peso / (altura * altura);
        const categoria = this.determinarCategoriaIMC(imc);
        const recomendacion = this.generarRecomendacion(categoria);
        
        this.elementos.textoIMC.textContent = `Tu IMC es: ${imc.toFixed(2)}`;
        this.elementos.categoriaIMC.textContent = `Categoría: ${categoria}`;
        this.elementos.recomendacionIMC.textContent = `Recomendación: ${recomendacion}`;
        
        this.aplicarColorCategoria(categoria);
        this.elementos.resultado.style.display = 'block';
        
        if (typeof mostrarNotificacion === 'function') {
            mostrarNotificacion('📊 IMC calculado localmente', 'success');
        }
    }

    determinarCategoriaIMC(imc) {
        if (imc < 18.5) return 'Bajo peso';
        if (imc < 24.9) return 'Peso normal';
        if (imc < 29.9) return 'Sobrepeso';
        if (imc < 34.9) return 'Obesidad grado I';
        if (imc < 39.9) return 'Obesidad grado II';
        return 'Obesidad grado III';
    }

    generarRecomendacion(categoria) {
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

    aplicarColorCategoria(categoria) {
        const colores = {
            'Bajo peso': '#F59E0B',
            'Peso normal': '#10B981',
            'Sobrepeso': '#F59E0B',
            'Obesidad grado I': '#EF4444',
            'Obesidad grado II': '#DC2626',
            'Obesidad grado III': '#991B1B'
        };

        const color = colores[categoria] || '#6B7280';
        this.elementos.categoriaIMC.style.color = color;
        this.elementos.textoIMC.style.color = color;
    }

    mostrarSeccion() {
        if (typeof mostrarSeccion === 'function') {
            mostrarSeccion('calculadora');
        }
        
        // Limpiar resultados anteriores
        if (this.elementos.resultado) {
            this.elementos.resultado.style.display = 'none';
        }
        if (this.elementos.peso) this.elementos.peso.value = '';
        if (this.elementos.altura) this.elementos.altura.value = '';
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    window.calculadoraManager = new CalculadoraManager();
    
    setTimeout(() => {
        if (window.calculadoraManager) {
            window.calculadoraManager.inicializar();
        }
    }, 100);
});