/**
 * Configuração da API OpenWeatherMap
 * Substitua YOUR_API_KEY pela sua chave de API
 */

const CONFIG = {
    // Obtenha sua chave em: https://openweathermap.org/api
    API_KEY: 'REPLACE_WITH_YOUR_API_KEY',
    
    // URLs da API
    API_URLS: {
        current: 'https://api.openweathermap.org/data/2.5/weather',
        forecast: 'https://api.openweathermap.org/data/2.5/forecast',
        geocode: 'https://api.openweathermap.org/geo/1.0/direct',
        reverse_geocode: 'https://api.openweathermap.org/geo/1.0/reverse'
    },
    
    // Unidades padrão
    UNITS: 'metric', // metric, imperial, standard
    LANGUAGE: 'pt_br',
    
    // Configurações de cache
    CACHE_DURATION: 10 * 60 * 1000, // 10 minutos em ms
    
    // Chaves do localStorage
    STORAGE_KEYS: {
        favorites: 'weather_favorites',
        search_history: 'weather_search_history',
        theme: 'weather_theme',
        last_location: 'weather_last_location'
    }
};

// Verificar se API_KEY foi configurada
if (CONFIG.API_KEY === 'REPLACE_WITH_YOUR_API_KEY') {
    console.warn('⚠️ API Key não configurada. Acesse https://openweathermap.org/api para obter uma chave.');
}