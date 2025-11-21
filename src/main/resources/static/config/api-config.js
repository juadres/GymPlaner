// config/api-config.js
const APIConfig = {
    // DeepSeek API (GRATUITA y FUNCIONAL)
    deepseek: {
        apiKey: 'sk-your-api-key-here', // Obtén una gratis en https://platform.deepseek.com/
        endpoint: 'https://api.deepseek.com/v1/chat/completions',
        model: 'deepseek-chat'
    },
    
    // Fallback: OpenAI (si quieres tener opción premium)
    openai: {
        apiKey: 'sk-tu-api-key-aqui',
        endpoint: 'https://api.openai.com/v1/chat/completions',
        model: 'gpt-3.5-turbo'
    }
};

// Modo de operación
const APIProvider = 'deepseek'; // 'deepseek' o 'openai'
const ModoDemo = false; // Cambiar a false cuando tengas API Key