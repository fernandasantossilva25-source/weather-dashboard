/**
 * Weather API - Gerenciamento de requisições à OpenWeatherMap
 */

class WeatherAPI {
    constructor() {
        this.cache = new Map();
    }

    /**
     * Busca dados do clima atual
     */
    async getCurrentWeather(cityName) {
        const cacheKey = `current_${cityName}`;
        const cached = this.getFromCache(cacheKey);
        
        if (cached) {
            return cached;
        }

        try {
            const response = await fetch(
                `${CONFIG.API_URLS.current}?q=${encodeURIComponent(cityName)}&units=${CONFIG.UNITS}&lang=${CONFIG.LANGUAGE}&appid=${CONFIG.API_KEY}`
            );

            if (!response.ok) {
                throw new Error(`Erro: ${response.status}`);
            }

            const data = await response.json();
            this.setInCache(cacheKey, data);
            return data;
        } catch (error) {
            throw new Error(`Não foi possível obter dados da cidade: ${error.message}`);
        }
    }

    /**
     * Busca previsão de 5 dias
     */
    async getForecast(lat, lon) {
        const cacheKey = `forecast_${lat}_${lon}`;
        const cached = this.getFromCache(cacheKey);
        
        if (cached) {
            return cached;
        }

        try {
            const response = await fetch(
                `${CONFIG.API_URLS.forecast}?lat=${lat}&lon=${lon}&units=${CONFIG.UNITS}&lang=${CONFIG.LANGUAGE}&appid=${CONFIG.API_KEY}`
            );

            if (!response.ok) {
                throw new Error(`Erro: ${response.status}`);
            }

            const data = await response.json();
            this.setInCache(cacheKey, data);
            return data;
        } catch (error) {
            throw new Error(`Não foi possível obter previsão: ${error.message}`);
        }
    }

    /**
     * Busca por geolocalização
     */
    async getCurrentLocationWeather() {
        return new Promise((resolve, reject) => {
            if (!navigator.geolocation) {
                reject(new Error('Geolocalização não suportada'));
                return;
            }

            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    try {
                        const { latitude, longitude } = position.coords;
                        const response = await fetch(
                            `${CONFIG.API_URLS.current}?lat=${latitude}&lon=${longitude}&units=${CONFIG.UNITS}&lang=${CONFIG.LANGUAGE}&appid=${CONFIG.API_KEY}`
                        );

                        if (!response.ok) {
                            throw new Error(`Erro: ${response.status}`);
                        }

                        const data = await response.json();
                        resolve(data);
                    } catch (error) {
                        reject(new Error(`Erro ao obter clima: ${error.message}`));
                    }
                },
                (error) => {
                    reject(new Error(`Erro de geolocalização: ${error.message}`));
                }
            );
        });
    }

    /**
     * Busca sugestões de cidades
     */
    async searchCities(query) {
        if (!query || query.length < 2) {
            return [];
        }

        try {
            const response = await fetch(
                `${CONFIG.API_URLS.geocode}?q=${encodeURIComponent(query)}&limit=5&appid=${CONFIG.API_KEY}`
            );

            if (!response.ok) {
                throw new Error(`Erro: ${response.status}`);
            }

            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Erro ao buscar cidades:', error);
            return [];
        }
    }

    /**
     * Gerenciamento de cache
     */
    getFromCache(key) {
        const item = this.cache.get(key);
        
        if (!item) {
            return null;
        }

        if (Date.now() - item.timestamp > CONFIG.CACHE_DURATION) {
            this.cache.delete(key);
            return null;
        }

        return item.data;
    }

    setInCache(key, data) {
        this.cache.set(key, {
            data,
            timestamp: Date.now()
        });
    }

    clearCache() {
        this.cache.clear();
    }
}

// Criar instância global
const weatherAPI = new WeatherAPI();