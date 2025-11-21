// js/apis.js - API COMPLETAMENTE FUNCIONAL
class GymPlannerAPIs {
    constructor() {
        this.chatHistory = [];
        this.conversationContext = [];
    }

    // 🔥 CALCULADORA DE CALORÍAS MEJORADA
    calcularCaloriasDiarias(edad, peso, altura, genero, objetivo, actividad) {
        // Fórmula Mifflin-St Jeor (más precisa)
        let tmb;
        if (genero === 'male') {
            tmb = (10 * peso) + (6.25 * altura) - (5 * edad) + 5;
        } else {
            tmb = (10 * peso) + (6.25 * altura) - (5 * edad) - 161;
        }

        const caloriasMantenimiento = Math.round(tmb * parseFloat(actividad));
        
        const objetivos = {
            'perder': {
                calorias: caloriasMantenimiento - 500,
                descripcion: 'Pérdida de grasa',
                recomendacion: 'Déficit moderado para perder ~0.5kg por semana'
            },
            'mantener': {
                calorias: caloriasMantenimiento,
                descripcion: 'Mantenimiento',
                recomendacion: 'Balance calórico para mantener tu peso actual'
            },
            'ganar': {
                calorias: caloriasMantenimiento + 300,
                descripcion: 'Aumento muscular',
                recomendacion: 'Superávit controlado para ganar masa muscular limpia'
            }
        };

        const objetivoData = objetivos[objetivo] || objetivos.mantener;
        const caloriasObjetivo = objetivoData.calorias;

        return {
            mantenimiento: caloriasMantenimiento,
            objetivo: caloriasObjetivo,
            peso: peso,
            descripcionObjetivo: objetivoData.descripcion,
            recomendacionObjetivo: objetivoData.recomendacion,
            proteinas: Math.round(peso * 1.8),  // 1.8g por kg de peso
            carbohidratos: Math.round((caloriasObjetivo * 0.45) / 4),  // 45% de calorías
            grasas: Math.round((caloriasObjetivo * 0.25) / 9),         // 25% de calorías
            caloriasProteinas: Math.round(peso * 1.8 * 4),
            caloriasCarbohidratos: Math.round((caloriasObjetivo * 0.45)),
            caloriasGrasas: Math.round((caloriasObjetivo * 0.25)),
            agua: Math.round(peso * 35) // ml de agua por día
        };
    }

    // 🧠 ASISTENTE IA FUNCIONAL CON DEEPSEEK
    async consultarAsistenteIA(mensaje, datosUsuario = {}) {
        // Si no hay API Key configurada, usar modo demo mejorado
        if (APIConfig.deepseek.apiKey === 'sk-your-api-key-here' || ModoDemo) {
            return await this.respuestaDemoMejorada(mensaje, datosUsuario);
        }

        try {
            // Agregar contexto de conversación
            this.conversationContext.push({
                role: "user",
                content: this.construirPrompt(mensaje, datosUsuario)
            });

            // Mantener solo los últimos 10 mensajes para no exceder tokens
            if (this.conversationContext.length > 10) {
                this.conversationContext = this.conversationContext.slice(-10);
            }

            const response = await fetch(APIConfig.deepseek.endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${APIConfig.deepseek.apiKey}`
                },
                body: JSON.stringify({
                    model: APIConfig.deepseek.model,
                    messages: this.conversationContext,
                    max_tokens: 500,
                    temperature: 0.7,
                    stream: false
                })
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`API Error ${response.status}: ${errorText}`);
            }

            const data = await response.json();
            const respuesta = data.choices[0].message.content;

            // Agregar respuesta al contexto
            this.conversationContext.push({
                role: "assistant",
                content: respuesta
            });

            return respuesta;

        } catch (error) {
            console.error('❌ Error en API de IA:', error);
            // Fallback a respuestas demo mejoradas
            return await this.respuestaDemoMejorada(mensaje, datosUsuario);
        }
    }

    construirPrompt(mensaje, datosUsuario) {
        return `Eres un experto en nutrición deportiva, entrenamiento y suplementación. 
        
CONTEXTO DEL USUARIO:
${datosUsuario.peso ? `- Peso: ${datosUsuario.peso} kg` : ''}
${datosUsuario.altura ? `- Altura: ${datosUsuario.altura} cm` : ''}
${datosUsuario.edad ? `- Edad: ${datosUsuario.edad} años` : ''}
${datosUsuario.genero ? `- Género: ${datosUsuario.genero === 'male' ? 'Hombre' : 'Mujer'}` : ''}

DIRECTIVAS:
- Responde de manera CONCISA pero COMPLETA (150-300 palabras)
- Usa emojis relevantes para hacerlo más visual 🏋️‍♂️🍗💧
- Sé PRÁCTICO y da consejos ACCIONABLES
- Incluye ejemplos específicos cuando sea relevante
- Mantén un tono MOTIVADOR pero PROFESIONAL
- Si no tienes suficiente información, pide detalles específicos

PREGUNTA DEL USUARIO: "${mensaje}"

RESPUESTA:`;
    }

    // MODO DEMEO MEJORADO CON RESPUESTAS MÁS INTELIGENTES
    async respuestaDemoMejorada(pregunta, datosUsuario) {
        // Simular delay de red real
        await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
        
        const respuestasContextuales = {
            // Nutrición general
            'hola|buenas|saludos': `¡Hola! 🏋️‍♂️ Soy tu asistente de fitness. Veo que ${datosUsuario.peso ? `pesas ${datosUsuario.peso}kg` : 'no has ingresado tu peso'}. ¿En qué puedo ayudarte hoy? Puedo asistirte con:
• Planes de nutrición 🍎
• Rutinas de ejercicio 💪
• Suplementación 💊
• Técnicas de entrenamiento 📈`,

            'comer antes de entrenar|alimentación pre entreno': `🍌 **ALIMENTACIÓN PRE-ENTRENO** (45-60 min antes):

• **CARBOHIDRATOS COMPLEJOS**: Avena, pan integral, batata
• **PROTEÍNA LIGERA**: Yogurt griego, 1-2 huevos, proteína en polvo
• **FRUTA**: Plátano, manzana, frutos rojos
• **EJEMPLO PRÁCTICO**: 
  - 1 taza de avena + 1 plátano
  - 2 rebanadas pan integral + 2 huevos
  - Yogurt griego + frutos rojos

💡 **Evita**: Grasas pesadas, comidas muy abundantes, azúcares simples`,

            'después de entrenar|post entreno|recuperación': `💪 **NUTRICIÓN POST-ENTRENO** (ventana 30-60 min):

• **PROTEÍNA**: 20-30g (proteína en polvo, pollo, atún)
• **CARBOHIDRATOS**: Arroz, pasta, patatas, fruta
• **HIDRATACIÓN**: Agua + electrolitos si sudaste mucho
• **EJEMPLOS**:
  - Batido de proteína + plátano
  - Pechuga de pollo + arroz
  - Atún + patatas

⚡ **Objetivo**: Reparar músculo + reponer glucógeno`,

            'suplementos|proteína|creatina': `💊 **SUPLEMENTACIÓN BÁSICA**:

• **PROTEÍNA EN POLVO**: 1-2 servings/día post-entreno
• **CREATINA**: 5g/día - mejora fuerza y masa muscular
• **MULTIVITAMÍNICO**: Cubre deficiencias nutricionales
• **OMEGA-3**: Antiinflamatorio, salud cardiovascular
• **PRE-ENTRENO**: Opcional - cafeína, beta-alanina

⚠️ **IMPORTANTE**: Los suplementos COMPLEMENTAN una buena alimentación, no la reemplazan. Consulta con profesional.`,

            'perder grasa|definición|quemar grasa': `🔥 **ESTRATEGIA PARA PÉRDIDA DE GRASA**:

• **DÉFICIT CALÓRICO**: 300-500 kcal menos de tu mantenimiento
• **PROTEÍNA ALTA**: 1.8-2.2g/kg para preservar músculo
• **EJERCICIO**: Cardio + pesas (no solo cardio)
• **ALIMENTOS CLAVE**: 
  - Verduras (volumen, pocas calorías)
  - Proteínas magras (saciante)
  - Grasas saludables (hormonas)

📊 **Ejemplo para ${datosUsuario.peso || 70}kg**: ${Math.round((datosUsuario.peso || 70) * 1.8)}g proteína/día`,

            'ganar músculo|masa muscular|volumen': `🏋️ **ESTRATEGIA PARA GANAR MÚSCULO**:

• **SUPERÁVIT CALÓRICO**: 200-300 kcal sobre mantenimiento
• **PROTEÍNA**: 1.8-2.2g/kg de peso
• **ENTRENAMIENTO**: Progresión de cargas + volumen adecuado
• **DESCANSO**: 7-9 horas sueño + días de descanso
• **NUTRICIÓN**: 
  - Carbohidratos para energía
  - Grasas para hormonas
  - Proteína para construcción

💪 **Paciencia**: 0.5-1kg músculo/mes es realista`,

            // Entrenamiento
            'rutina|ejercicios|entrenamiento': `📊 **CONSEJOS DE ENTRENAMIENTO**:

• **CONSISTENCIA > INTENSIDAD**: Mejor 3x/semana constante que 5x una semana
• **PROGRESIÓN**: Aumenta peso/repeticiones gradualmente
• **TÉCNICA**: Prioriza forma correcta sobre peso
• **DESCANSO**: 48h entre trabajar mismos músculos
• **EJEMPLO SPLIT**:
  - Push/Pull/Legs
  - Torso/Piernas
  - Full Body (principiantes)

¿Qué tipo de rutina te interesa?`,

            // Default inteligente
            'default': `💡 **RECOMENDACIÓN GENERAL**:

Basado en ${datosUsuario.peso ? `tu peso de ${datosUsuario.peso}kg` : 'tu perfil'}, te sugiero:

• **PROTEÍNA**: ${datosUsuario.peso ? Math.round(datosUsuario.peso * 1.8) + 'g/día' : '1.8-2.2g por kg de peso'}
• **AGUA**: ${datosUsuario.peso ? Math.round(datosUsuario.peso * 35) + 'ml/día' : '2-3 litros diarios'}
• **DESCANSO**: 7-9 horas de sueño de calidad
• **CONSISTENCIA**: Entrenamiento regular + alimentación constante

¿En qué aspecto específico te gustaría profundizar? 🏋️‍♂️`
        };

        // Buscar respuesta contextual
        for (const [key, value] of Object.entries(respuestasContextuales)) {
            const keywords = key.split('|');
            if (keywords.some(keyword => pregunta.toLowerCase().includes(keyword))) {
                return value;
            }
        }

        return respuestasContextuales.default;
    }

    // Limpiar historial de conversación
    limpiarConversacion() {
        this.conversationContext = [];
    }
}

const gymAPIs = new GymPlannerAPIs();