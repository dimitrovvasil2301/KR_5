const weatherService = require("../services/weatherService")

// GET все города
const getAllWeather = (req, res) => {
  try {
    const weather = weatherService.getAllWeather()
    res.json({
      success: true,
      count: weather.length,
      data: weather,
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// GET погода конкретного города
const getWeatherByCity = (req, res) => {
  try {
    const { city } = req.params
    const weather = weatherService.getWeatherByCity(city)

    if (!weather) {
      return res.status(404).json({
        error: `Город "${city}" не найден`,
      })
    }

    res.json({
      success: true,
      data: weather,
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// POST добавить новый город
const addWeather = (req, res) => {
  try {
    const { city, temperature, condition, humidity } = req.body

    if (!city || temperature === undefined || !condition) {
      return res.status(400).json({
        error: "Требуются поля: city, temperature, condition",
      })
    }

    const newWeather = weatherService.addWeather({
      city,
      temperature,
      condition,
      humidity: humidity || 50,
    })

    res.status(201).json({
      success: true,
      message: `Погода для "${city}" добавлена`,
      data: newWeather,
    })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

// PUT обновить погоду города
const updateWeather = (req, res) => {
  try {
    const { city } = req.params
    const { temperature, condition, humidity } = req.body

    const updated = weatherService.updateWeather(city, {
      temperature,
      condition,
      humidity,
    })

    if (!updated) {
      return res.status(404).json({
        error: `Город "${city}" не найден`,
      })
    }

    res.json({
      success: true,
      message: `Погода для "${city}" обновлена`,
      data: updated,
    })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

// DELETE удалить город
const deleteWeather = (req, res) => {
  try {
    const { city } = req.params
    const deleted = weatherService.deleteWeather(city)

    if (!deleted) {
      return res.status(404).json({
        error: `Город "${city}" не найден`,
      })
    }

    res.json({
      success: true,
      message: `Город "${city}" удалён`,
      data: deleted,
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// GET поиск по параметрам
const searchWeather = (req, res) => {
  try {
    const { minTemp, maxTemp, condition } = req.query

    const results = weatherService.searchWeather({
      minTemp: minTemp ? Number.parseInt(minTemp) : null,
      maxTemp: maxTemp ? Number.parseInt(maxTemp) : null,
      condition: condition || null,
    })

    res.json({
      success: true,
      count: results.length,
      filters: { minTemp, maxTemp, condition },
      data: results,
    })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

module.exports = {
  getAllWeather,
  getWeatherByCity,
  addWeather,
  updateWeather,
  deleteWeather,
  searchWeather,
}
