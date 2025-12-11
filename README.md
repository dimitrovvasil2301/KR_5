# 🌤️ Погодный виджет - Express.js API

Полнофункциональное Express.js приложение для управления данными о погоде с RESTful API, фиктивными данными и веб-интерфейсом.

## ✨ Возможности

- ✅ Полный RESTful API (GET, POST, PUT, DELETE)
- ✅ Работа с параметрами маршрута (req.params)
- ✅ Query-параметры (req.query)
- ✅ Парсинг JSON и URL-encoded данных
- ✅ Собственные middleware (логирование, валидация)
- ✅ Раздача статических файлов
- ✅ Модульная архитектура (routes + controllers + services)
- ✅ Веб-интерфейс с вкладками
- ✅ Поиск по параметрам (температура, условия)

## 📁 Структура проекта

\`\`\`
weather-widget/
├── server.js                 # Главный файл сервера
├── package.json             # Зависимости проекта
├── README.md                # Документация
├── src/
│   ├── middleware/
│   │   └── index.js        # Собственные middleware
│   ├── routes/
│   │   └── weatherRoutes.js # API маршруты
│   ├── controllers/
│   │   └── weatherController.js # Логика обработки запросов
│   └── services/
│       └── weatherService.js    # Работа с данными
├── public/
│   ├── index.html          # Главная страница
│   ├── styles.css          # Стили
│   └── script.js           # Клиентский скрипт
└── logs/
    └── requests.log        # Логи запросов
\`\`\`

## 🚀 Установка и запуск

### 1. Установка зависимостей
\`\`\`bash
npm install
\`\`\`

### 2. Запуск сервера
\`\`\`bash
npm start
\`\`\`

Сервер будет доступен на `http://localhost:3000`

## 📚 API Документация

### Аутентификация

Все запросы требуют API ключ. Передавайте его одним из способов:

- **Query параметр**: `?api_key=demo-key-12345`
- **Заголовок**: `x-api-key: demo-key-12345`

### Endpoints

#### 1. Получить все города
\`\`\`
GET /api/weather?api_key=demo-key-12345
\`\`\`

**Ответ:**
\`\`\`json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "id": 1,
      "city": "Москва",
      "temperature": -5,
      "condition": "Снег",
      "humidity": 75,
      "windSpeed": 12,
      "timestamp": "2024-01-15T10:30:00.000Z"
    }
  ]
}
\`\`\`

#### 2. Получить погоду конкретного города
\`\`\`
GET /api/weather/:city?api_key=demo-key-12345
\`\`\`

**Пример:**
\`\`\`
GET /api/weather/Москва?api_key=demo-key-12345
\`\`\`

#### 3. Добавить новый город
\`\`\`
POST /api/weather?api_key=demo-key-12345
Content-Type: application/json

{
  "city": "Тверь",
  "temperature": 5,
  "condition": "Ясно",
  "humidity": 60
}
\`\`\`

#### 4. Обновить данные о погоде
\`\`\`
PUT /api/weather/:city?api_key=demo-key-12345
Content-Type: application/json

{
  "temperature": -2,
  "condition": "Облачно",
  "humidity": 70
}
\`\`\`

#### 5. Удалить город
\`\`\`
DELETE /api/weather/:city?api_key=demo-key-12345
\`\`\`

#### 6. Поиск по параметрам
\`\`\`
GET /api/weather/search/advanced?minTemp=-10&maxTemp=10&condition=Снег&api_key=demo-key-12345
\`\`\`

## 🔧 Middleware

### 1. Request Logger (requestLogger)
Логирует все входящие запросы в консоль и файл `logs/requests.log`

\`\`\`javascript
[2024-01-15T10:30:00.000Z] GET /api/weather - IP: ::1
\`\`\`

### 2. API Key Validator (apiKeyValidator)
Проверяет наличие валидного API ключа перед обработкой запроса

### 3. Error Handler (errorHandler)
Обрабатывает ошибки и возвращает структурированный ответ

## 📊 Примеры использования

### cURL

\`\`\`bash
# Получить все города
curl http://localhost:3000/api/weather?api_key=demo-key-12345

# Добавить город
curl -X POST http://localhost:3000/api/weather?api_key=demo-key-12345 \
  -H "Content-Type: application/json" \
  -d '{"city":"Тверь","temperature":5,"condition":"Ясно","humidity":60}'

# Обновить город
curl -X PUT http://localhost:3000/api/weather/Москва?api_key=demo-key-12345 \
  -H "Content-Type: application/json" \
  -d '{"temperature":-10}'

# Удалить город
curl -X DELETE http://localhost:3000/api/weather/Москва?api_key=demo-key-12345

# Поиск
curl "http://localhost:3000/api/weather/search/advanced?minTemp=-10&maxTemp=10&api_key=demo-key-12345"
\`\`\`

### JavaScript (Fetch API)

\`\`\`javascript
// Получить все города
const response = await fetch('/api/weather?api_key=demo-key-12345');
const data = await response.json();
console.log(data.data);

// Добавить город
const newWeather = {
  city: 'Тверь',
  temperature: 5,
  condition: 'Ясно',
  humidity: 60
};

const response = await fetch('/api/weather?api_key=demo-key-12345', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(newWeather)
});
\`\`\`

## 🎨 Веб-интерфейс

Приложение включает интерактивный веб-интерфейс с вкладками:

1. **Просмотр** - Просмотр всех городов и их погоды
2. **Добавить** - Добавление нового города
3. **Поиск** - Поиск по температуре и условиям
4. **API Документация** - Справка по всем endpoints

## 🧪 Тестирование

### Данные по умолчанию

Приложение начинает работу с 5 городами:

- Москва: -5°C, Снег
- Санкт-Петербург: -8°C, Пасмурно
- Казань: -3°C, Облачно
- Новосибирск: -15°C, Снег
- Екатеринбург: -10°C, Ясно

## 📝 Требования Express.js

- ✅ Базовый Express-сервер (server.js)
- ✅ Маршруты: GET, POST, PUT, DELETE
- ✅ Параметры маршрута (req.params)
- ✅ Query-параметры (req.query)
- ✅ Парсинг JSON (express.json())
- ✅ Парсинг URL-encoded (express.urlencoded())
- ✅ Собственный middleware (requestLogger, apiKeyValidator)
- ✅ Раздача статических файлов (express.static)
- ✅ Модульная архитектура (routes + controllers + services)

## 🔐 Безопасность

- API ключ обязателен для всех запросов
- Все данные валидируются на сервере
- Логирование всех запросов

## 📈 Расширение функциональности

Возможные улучшения:

- Добавить базу данных (MongoDB, PostgreSQL)
- Реализовать аутентификацию пользователей
- Добавить real-time обновления через WebSocket
- Интеграция с реальным API погоды
- Добавить unit-тесты
- Реализовать кеширование

## 📄 Лицензия

MIT

## 👨‍💻 Автор

Студент

---

**Дата создания:** 2024
**Версия:** 1.0.0
