/**
 * Weather Dashboard - Main Application
 */

class WeatherDashboard {
    constructor() {
        this.weatherAPI = weatherAPI;
        this.uiManager = uiManager;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadLastLocation();
    }

    /**
     * Configura event listeners
     */
    setupEventListeners() {
        // Busca
        const searchInput = document.getElementById('searchInput');
        const searchBtn = document.getElementById('searchBtn');
        const geoBtn = document.getElementById('geoBtn');
        const themeBtn = document.getElementById('themeBtn');

        searchInput?.addEventListener('input', (e) => this.handleSearch(e.target.value));
        searchInput?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchBtn?.click();
            }
        });
        searchBtn?.addEventListener('click', () => this.searchCity(searchInput.value));
        geoBtn?.addEventListener('click', () => this.getLocationWeather());
        themeBtn?.addEventListener('click', () => this.uiManager.toggleTheme());

        // Favoritos
        document.getElementById('favoriteBtn')?.addEventListener('click', () => {
            const cityName = document.getElementById('cityName').textContent;
            if (cityName) {
                this.uiManager.toggleFavorite(cityName);
            }
        });
    }

    /**
     * Busca sugestões conforme digita
     */
    async handleSearch(query) {
        if (!query || query.length < 2) {
            this.uiManager.displaySuggestions([]);
            return;
        }

        try {
            const cities = await this.weatherAPI.searchCities(query);
            this.uiManager.displaySuggestions(cities);

            // Adicionar listeners aos itens de sugestão
            document.querySelectorAll('.suggestion-item').forEach(item => {
                item.addEventListener('click', () => {
                    document.getElementById('searchInput').value = item.dataset.city;
                    this.searchCity(item.dataset.city);
                    this.uiManager.displaySuggestions([]);
                });
            });
        } catch (error) {
            console.error('Erro ao buscar cidades:', error);
        }
    }

    /**
     * Busca clima da cidade
     */
    async searchCity(cityName) {
        if (!cityName.trim()) {
            this.uiManager.showError('Por favor, digite um nome de cidade');
            return;
        }

        this.uiManager.showLoading();
        this.uiManager.displaySuggestions([]);

        try {
            const weatherData = await this.weatherAPI.getCurrentWeather(cityName);
            const forecastData = await this.weatherAPI.getForecast(weatherData.coord.lat, weatherData.coord.lon);
            
            this.uiManager.displayCurrentWeather(weatherData, forecastData);
            this.uiManager.hideLoading();
        } catch (error) {
            this.uiManager.hideLoading();
            this.uiManager.showError(error.message);
        }
    }

    /**
     * Obtém clima baseado em geolocalização
     */
    async getLocationWeather() {
        this.uiManager.showLoading();

        try {
            const weatherData = await this.weatherAPI.getCurrentLocationWeather();
            const forecastData = await this.weatherAPI.getForecast(weatherData.coord.lat, weatherData.coord.lon);
            
            this.uiManager.displayCurrentWeather(weatherData, forecastData);
            document.getElementById('searchInput').value = weatherData.name;
            this.uiManager.hideLoading();
        } catch (error) {
            this.uiManager.hideLoading();
            this.uiManager.showError(`Erro de localização: ${error.message}`);
        }
    }

    /**
     * Carrega última localização salva
     */
    async loadLastLocation() {
        const lastCity = this.uiManager.loadLastLocation();
        
        if (lastCity) {
            document.getElementById('searchInput').value = lastCity;
            await this.searchCity(lastCity);
        } else {
            // Tentar usar geolocalização automática
            try {
                await this.getLocationWeather();
            } catch (error) {
                // Se falhar, apenas mostrar a interface
                this.uiManager.showError('Bem-vindo! Busque uma cidade para começar.');
            }
        }

        // Carregar favoritos
        this.loadFavoritesWeather();
    }

    /**
     * Carrega dados de cidades favoritas
     */
    async loadFavoritesWeather() {
        if (this.uiManager.favorites.length === 0) {
            return;
        }

        try {
            const weatherDataList = await Promise.all(
                this.uiManager.favorites.map(city => this.weatherAPI.getCurrentWeather(city))
            );
            this.uiManager.displayFavorites(weatherDataList);
        } catch (error) {
            console.error('Erro ao carregar favoritos:', error);
        }
    }
}

// Inicializar quando DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new WeatherDashboard();
    });
} else {
    new WeatherDashboard();
}