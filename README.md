# 🌦️ Weather Dashboard

Um dashboard de previsão de tempo moderno e responsivo com integração com a API pública OpenWeatherMap.

## 📋 Características

✅ **Funcionalidades Principais:**
- Busca de cidades com autocomplete
- Clima atual com detalhes completos
- Previsão de 5 dias
- Previsão por hora (próximas 24 horas)
- Cidades favoritas com Local Storage
- Geolocalização automática
- Tema Dark/Light mode
- Responsivo para todos os dispositivos
- Acessibilidade WCAG 2.1

✅ **Dados em Tempo Real:**
- Temperatura e sensação térmica
- Umidade e pressão
- Velocidade e direção do vento
- Visibilidade e nebulosidade
- Ícones dinâmicos do clima

✅ **Interface Avançada:**
- Cards informativos
- Animações suaves
- Gradientes modernos
- Tema persistente no Local Storage
- Cache inteligente de dados

## 🚀 Como Usar

### 1. Obter API Key

1. Acesse [OpenWeatherMap](https://openweathermap.org/api)
2. Crie uma conta gratuita
3. Gere uma chave de API

### 2. Configurar a API Key

Abra `js/config.js` e substitua:

```javascript
const CONFIG = {
    API_KEY: 'REPLACE_WITH_YOUR_API_KEY', // ← Aqui
    // ...
};
```

Por sua chave de API.

### 3. Abrir Localmente

```bash
# Python 3
python -m http.server 8000

# Ou Node.js
npx http-server

# Depois acesse: http://localhost:8000
```

## 📁 Estrutura do Projeto

```
weather-dashboard/
├── index.html              # Arquivo principal
├── css/
│   └── styles.css         # Estilos completos
├── js/
│   ├── config.js          # Configuração da API
│   ├── weather-api.js     # Gerenciador de API
│   ├── ui-manager.js      # Gerenciador de UI
│   └── main.js            # Aplicação principal
└── README.md              # Este arquivo
```

## 🛠️ Tecnologias

- **HTML5** - Semântica correta
- **CSS3** - Grid, Flexbox, Variáveis, Dark Mode
- **JavaScript ES6+** - Classes, Async/Await, Fetch API
- **OpenWeatherMap API** - Dados de clima em tempo real
- **Local Storage** - Persistência de dados

## 📱 Responsividade

- ✅ Desktop (1200px+)
- ✅ Tablet (768px - 1199px)
- ✅ Mobile (480px - 767px)
- ✅ Small Mobile (< 480px)

## ♿ Acessibilidade

- ARIA labels completos
- Navegação por teclado
- Contraste de cores WCAG AA
- Suporte a modo de movimento reduzido
- Semântica HTML5 correta

## 🔒 Local Storage

O aplicativo salva:
- **Cidades favoritas** - Para acesso rápido
- **Tema preferido** - Light ou Dark
- **Última localização** - Carrega automaticamente
- **Histórico de buscas** - Para sugestões futuras

## 📊 Cache Inteligente

Dados são cacheados por 10 minutos para:
- Reduzir chamadas à API
- Melhorar performance
- Economizar quota da API

## 🌐 Integração com OpenWeatherMap

A API é chamada para:
- `GET /weather` - Clima atual
- `GET /forecast` - Previsão de 5 dias
- `GET /geo/direct` - Busca de cidades

## 📝 Exemplo de Uso

```javascript
// Buscar clima de uma cidade
const weather = await weatherAPI.getCurrentWeather('São Paulo');

// Obter geolocalização
const currentWeather = await weatherAPI.getCurrentLocationWeather();

// Buscar sugestões
const suggestions = await weatherAPI.searchCities('Rio');
```

## 🎨 Temas

### Light Mode (Padrão)
- Fundo claro
- Texto escuro
- Cores vibrantes

### Dark Mode
- Fundo escuro
- Texto claro
- Cores ajustadas para conforto visual

## 📞 Suporte

Para problemas com a API, visite:
- [OpenWeatherMap Docs](https://openweathermap.org/api)
- [OpenWeatherMap Support](https://openweathermap.org/support)

## 📄 Licença

MIT License - Veja LICENSE para detalhes

## 👨‍💻 Desenvolvedor

Desenvolvido com ❤️

---

**Dica:** Use a API gratuita do OpenWeatherMap com limite de 60 chamadas/minuto e até 5 dias de previsão.
