/**
 * UI Manager - Gerenciamento da Interface do Usuário
 */

class UIManager {
    constructor() {
        this.favorites = this.loadFavorites();
        this.currentCity = this.loadLastLocation();
        this.setupTheme();
    }

    /**
     * Carrega tema salvo
     */
    setupTheme() {
        const savedTheme = localStorage.getItem(CONFIG.STORAGE_KEYS.theme) || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        this.updateThemeButton(savedTheme);
    }

    /**
     * Alterna tema
     */
    toggleTheme() {
        const current = document.documentElement.getAttribute('data-theme');
        const newTheme = current === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem(CONFIG.STORAGE_KEYS.theme, newTheme);
        this.updateThemeButton(newTheme);
    }

    /**
     * Atualiza ícone do tema
     */
    updateThemeButton(theme) {
        const btn = document.getElementById('themeBtn');
        if (btn) {
            btn.textContent = theme === 'light' ? '🌙' : '☀️';
        }
    }

    /**
     * Mostra spinner de carregamento
     */
    showLoading() {
        const spinner = document.getElementById('loadingSpinner');
        if (spinner) {
            spinner.style.display = 'flex';
        }
        this.hideError();
    }

    /**
     * Esconde spinner
     */
    hideLoading() {
        const spinner = document.getElementById('loadingSpinner');
        if (spinner) {
            spinner.style.display = 'none';
        }
    }

    /**
     * Mostra mensagem de erro
     */
    showError(message) {
        const errorDiv = document.getElementById('errorMessage');
        if (errorDiv) {
            errorDiv.textContent = message;
            errorDiv.style.display = 'block';
            setTimeout(() => this.hideError(), 5000);
        }
    }

    /**
     * Esconde mensagem de erro
     */
    hideError() {
        const errorDiv = document.getElementById('errorMessage');
        if (errorDiv) {
            errorDiv.style.display = 'none';
        }
    }

    /**
     * Exibe clima atual
     */
    displayCurrentWeather(weatherData, forecastData) {
        const section = document.getElementById('currentWeatherSection');
        if (!section) return;

        // Informações básicas
        document.getElementById('cityName').textContent = weatherData.name;
        document.getElementById('countryName').textContent = weatherData.sys?.country || '';
        document.getElementById('currentDate').textContent = new Date().toLocaleDateString('pt-BR', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        // Temperatura e clima
        const temp = Math.round(weatherData.main.temp);
        const feelsLike = Math.round(weatherData.main.feels_like);
        document.getElementById('temperature').textContent = temp;
        document.getElementById('weatherDescription').textContent = 
            this.capitalizeText(weatherData.weather[0].description);
        document.getElementById('feelsLike').textContent = `Sensação térmica: ${feelsLike}°C`;

        // Ícone do clima
        const iconCode = weatherData.weather[0].icon;
        document.getElementById('weatherIcon').src = this.getWeatherIconUrl(iconCode);

        // Detalhes
        document.getElementById('humidity').textContent = `${weatherData.main.humidity}%`;
        document.getElementById('windSpeed').textContent = `${weatherData.wind.speed.toFixed(1)} m/s`;
        document.getElementById('windDirection').textContent = this.getWindDirection(weatherData.wind.deg);
        document.getElementById('pressure').textContent = `${weatherData.main.pressure} hPa`;
        document.getElementById('visibility').textContent = `${(weatherData.visibility / 1000).toFixed(1)} km`;
        document.getElementById('cloudiness').textContent = `${weatherData.clouds.all}%`;

        // Atualizar botão de favorito
        this.updateFavoriteButton(weatherData.name);

        section.style.display = 'block';

        // Exibir previsão
        if (forecastData) {
            this.displayHourlyForecast(forecastData);
            this.displayForecast(forecastData);
        }

        // Salvar última localização
        this.saveLastLocation(weatherData.name);
    }

    /**
     * Exibe previsão por hora
     */
    displayHourlyForecast(forecastData) {
        const container = document.getElementById('hourlyContainer');
        const section = document.getElementById('hourlySection');
        
        if (!container || !section) return;

        // Pegar próximas 24 horas (8 intervalos de 3 horas)
        const hourlyData = forecastData.list.slice(0, 8);

        container.innerHTML = hourlyData.map(item => {
            const date = new Date(item.dt * 1000);
            const time = date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
            const temp = Math.round(item.main.temp);
            const iconCode = item.weather[0].icon;
            const condition = item.weather[0].main;

            return `
                <div class="hourly-item">
                    <div class="hourly-time">${time}</div>
                    <div class="hourly-icon">
                        <img src="${this.getWeatherIconUrl(iconCode)}" alt="${condition}">
                    </div>
                    <div class="hourly-temp">${temp}°</div>
                    <div class="hourly-condition">${condition}</div>
                </div>
            `;
        }).join('');

        section.style.display = 'block';
    }

    /**
     * Exibe previsão de 5 dias
     */
    displayForecast(forecastData) {
        const container = document.getElementById('forecastContainer');
        const section = document.getElementById('forecastSection');
        
        if (!container || !section) return;

        // Agrupar por dia
        const dailyData = {};
        forecastData.list.forEach(item => {
            const date = new Date(item.dt * 1000);
            const day = date.toLocaleDateString('pt-BR');
            
            if (!dailyData[day]) {
                dailyData[day] = {
                    date,
                    temps: [],
                    weather: item.weather[0],
                    humidity: item.main.humidity,
                    windSpeed: item.wind.speed
                };
            }
            dailyData[day].temps.push(item.main.temp);
        });

        container.innerHTML = Object.values(dailyData).slice(0, 5).map(day => {
            const minTemp = Math.round(Math.min(...day.temps));
            const maxTemp = Math.round(Math.max(...day.temps));
            const iconCode = day.weather.icon;

            return `
                <div class="forecast-card">
                    <div class="forecast-date">${day.date.toLocaleDateString('pt-BR', { weekday: 'short' })}</div>
                    <div class="forecast-icon">
                        <img src="${this.getWeatherIconUrl(iconCode)}" alt="${day.weather.main}">
                    </div>
                    <div class="forecast-temps">
                        <div>
                            <div class="forecast-temp-label">Máx</div>
                            <div class="forecast-temp">${maxTemp}°</div>
                        </div>
                        <div>
                            <div class="forecast-temp-label">Mín</div>
                            <div class="forecast-temp">${minTemp}°</div>
                        </div>
                    </div>
                    <div class="forecast-condition">${this.capitalizeText(day.weather.description)}</div>
                    <div class="forecast-details">
                        <div class="detail-item">💧 ${day.humidity}%</div>
                        <div class="detail-item">💨 ${day.windSpeed.toFixed(1)} m/s</div>
                    </div>
                </div>
            `;
        }).join('');

        section.style.display = 'block';
    }

    /**
     * Exibe sugestões de cidades
     */
    displaySuggestions(cities) {
        const container = document.getElementById('suggestions');
        if (!container) return;

        if (cities.length === 0) {
            container.innerHTML = '';
            container.classList.remove('active');
            return;
        }

        container.innerHTML = cities.map(city => `
            <div class="suggestion-item" data-city="${city.name}" data-country="${city.country}">
                📍 ${city.name}, ${city.country}
            </div>
        `).join('');

        container.classList.add('active');
    }

    /**
     * Gerencia favoritos
     */
    toggleFavorite(cityName) {
        if (this.favorites.includes(cityName)) {
            this.favorites = this.favorites.filter(c => c !== cityName);
        } else {
            this.favorites.push(cityName);
        }
        this.saveFavorites();
        this.updateFavoriteButton(cityName);
    }

    /**
     * Atualiza botão de favorito
     */
    updateFavoriteButton(cityName) {
        const btn = document.getElementById('favoriteBtn');
        if (btn) {
            const isFavorited = this.favorites.includes(cityName);
            btn.classList.toggle('favorited', isFavorited);
            btn.textContent = isFavorited ? '❤️' : '🤍';
        }
    }

    /**
     * Exibe cidades favoritas
     */
    displayFavorites(weatherDataList) {
        const container = document.getElementById('favoritesContainer');
        const section = document.getElementById('favoritesSection');
        
        if (!container || this.favorites.length === 0) {
            if (section) section.style.display = 'none';
            return;
        }

        container.innerHTML = weatherDataList.map(data => `
            <div class="favorite-card">
                <button class="remove-favorite" data-city="${data.name}">✕</button>
                <div class="favorite-city">${data.name}</div>
                <div class="favorite-temp">${Math.round(data.main.temp)}°</div>
                <div class="favorite-condition">${this.capitalizeText(data.weather[0].description)}</div>
            </div>
        `).join('');

        // Adicionar listeners aos botões de remover
        container.querySelectorAll('.remove-favorite').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const city = e.target.dataset.city;
                this.favorites = this.favorites.filter(c => c !== city);
                this.saveFavorites();
                this.displayFavorites(weatherDataList.filter(d => d.name !== city));
            });
        });

        // Adicionar listeners aos cards
        container.querySelectorAll('.favorite-card').forEach((card, index) => {
            card.addEventListener('click', (e) => {
                if (!e.target.classList.contains('remove-favorite')) {
                    // Disparar evento ou função para carregar essa cidade
                    const cityName = weatherDataList[index].name;
                    document.getElementById('searchInput').value = cityName;
                    document.getElementById('searchBtn').click();
                }
            });
        });

        section.style.display = 'block';
    }

    /**
     * Funções auxiliares
     */
    getWeatherIconUrl(iconCode) {
        return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    }

    capitalizeText(text) {
        return text.charAt(0).toUpperCase() + text.slice(1);
    }

    getWindDirection(deg) {
        const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE',
                           'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
        const index = Math.round(((deg %= 360) < 0 ? deg + 360 : deg) / 22.5) % 16;
        return directions[index];
    }

    /**
     * Local Storage
     */
    saveFavorites() {
        localStorage.setItem(CONFIG.STORAGE_KEYS.favorites, JSON.stringify(this.favorites));
    }

    loadFavorites() {
        const stored = localStorage.getItem(CONFIG.STORAGE_KEYS.favorites);
        return stored ? JSON.parse(stored) : [];
    }

    saveLastLocation(cityName) {
        localStorage.setItem(CONFIG.STORAGE_KEYS.last_location, cityName);
        this.currentCity = cityName;
    }

    loadLastLocation() {
        return localStorage.getItem(CONFIG.STORAGE_KEYS.last_location) || null;
    }
}

// Criar instância global
const uiManager = new UIManager();