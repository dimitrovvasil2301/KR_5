const express = require("express")
const path = require("path")
const weatherRoutes = require("./src/routes/weatherRoutes")
const { errorHandler, requestLogger, apiKeyValidator } = require("./src/middleware/index")

const app = express()
const PORT = process.env.PORT || 3000

// Middleware для парсинга JSON и URL-encoded данных
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Собственный middleware для логирования запросов
app.use(requestLogger)

// Раздача статических файлов
app.use(express.static(path.join(__dirname, "public")))

// API маршруты с валидацией
app.use("/api/weather", apiKeyValidator, weatherRoutes)

// Корневой маршрут
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"))
})

// Обработчик ошибок
app.use(errorHandler)

// 404 обработчик
app.use((req, res) => {
  res.status(404).json({ error: "Маршрут не найден" })
})

app.listen(PORT, () => {
  console.log(`🌤️ Сервер запущен на http://localhost:${PORT}`)
})
