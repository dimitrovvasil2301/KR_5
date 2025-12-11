const express = require("express")
const router = express.Router()
const weatherController = require("../controllers/weatherController")

// GET /api/weather - получить погоду всех городов
router.get("/", weatherController.getAllWeather)

// GET /api/weather/:city - получить погоду конкретного города
router.get("/:city", weatherController.getWeatherByCity)

// POST /api/weather - добавить новый город
router.post("/", weatherController.addWeather)

// PUT /api/weather/:city - обновить погоду города
router.put("/:city", weatherController.updateWeather)

// DELETE /api/weather/:city - удалить город
router.delete("/:city", weatherController.deleteWeather)

// GET /api/weather/search - поиск по параметрам (температура, условия)
router.get("/search/advanced", weatherController.searchWeather)

module.exports = router
