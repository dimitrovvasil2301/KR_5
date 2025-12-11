const fs = require("fs")
const path = require("path")

const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString()
  const logMessage = `[${timestamp}] ${req.method} ${req.path} - IP: ${req.ip}\n`

  console.log(logMessage.trim())

  // Логирование в файл
  const logsDir = path.join(__dirname, "../../logs")
  if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir)
  }

  fs.appendFileSync(path.join(logsDir, "requests.log"), logMessage)
  next()
}

const apiKeyValidator = (req, res, next) => {
  const apiKey = req.query.api_key || req.headers["x-api-key"]
  const validApiKey = process.env.API_KEY || "demo-key-12345"

  if (apiKey === validApiKey) {
    next()
  } else {
    res.status(401).json({
      error: "Неверный API ключ",
      message: "Передайте валидный API ключ через query параметр ?api_key=ваш-ключ или заголовок x-api-key",
    })
  }
}

const errorHandler = (err, req, res, next) => {
  console.error("Ошибка:", err.message)

  res.status(err.status || 500).json({
    error: err.message || "Внутренняя ошибка сервера",
    status: err.status || 500,
  })
}

module.exports = {
  requestLogger,
  apiKeyValidator,
  errorHandler,
}
