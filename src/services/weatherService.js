const weatherData = [
  {
    id: 1,
    city: "Москва",
    temperature: -5,
    condition: "Снег",
    humidity: 75,
    windSpeed: 12,
    timestamp: new Date(),
  },
  {
    id: 2,
    city: "Санкт-Петербург",
    temperature: -8,
    condition: "Пасмурно",
    humidity: 85,
    windSpeed: 15,
    timestamp: new Date(),
  },
  {
    id: 3,
    city: "Казань",
    temperature: -3,
    condition: "Облачно",
    humidity: 70,
    windSpeed: 10,
    timestamp: new Date(),
  },
  {
    id: 4,
    city: "Новосибирск",
    temperature: -15,
    condition: "Снег",
    humidity: 80,
    windSpeed: 18,
    timestamp: new Date(),
  },
  {
    id: 5,
    city: "Екатеринбург",
    temperature: -10,
    condition: "Ясно",
    humidity: 60,
    windSpeed: 8,
    timestamp: new Date(),
  },
]

let nextId = 6

// Получить все города
const getAllWeather = () => {
  return weatherData
}

// Получить погоду конкретного города
const getWeatherByCity = (city) => {
  return weatherData.find((w) => w.city.toLowerCase() === city.toLowerCase())
}

// Добавить новый город
const addWeather = (weatherInfo) => {
  const newWeather = {
    id: nextId++,
    city: weatherInfo.city,
    temperature: weatherInfo.temperature,
    condition: weatherInfo.condition,
    humidity: weatherInfo.humidity,
    windSpeed: Math.floor(Math.random() * 20) + 5,
    timestamp: new Date(),
  }

  weatherData.push(newWeather)
  return newWeather
}

// Обновить погоду города
const updateWeather = (city, updates) => {
  const weather = weatherData.find((w) => w.city.toLowerCase() === city.toLowerCase())

  if (!weather) return null

  if (updates.temperature !== undefined) weather.temperature = updates.temperature
  if (updates.condition !== undefined) weather.condition = updates.condition
  if (updates.humidity !== undefined) weather.humidity = updates.humidity
  weather.timestamp = new Date()

  return weather
}

// Удалить город
const deleteWeather = (city) => {
  const index = weatherData.findIndex((w) => w.city.toLowerCase() === city.toLowerCase())

  if (index === -1) return null

  const deleted = weatherData.splice(index, 1)
  return deleted[0]
}

// Поиск по параметрам
const searchWeather = (filters) => {
  return weatherData.filter((w) => {
    const tempMatch =
      (filters.minTemp === null || w.temperature >= filters.minTemp) &&
      (filters.maxTemp === null || w.temperature <= filters.maxTemp)

    const conditionMatch = !filters.condition || w.condition.toLowerCase().includes(filters.condition.toLowerCase())

    return tempMatch && conditionMatch
  })
}

module.exports = {
  getAllWeather,
  getWeatherByCity,
  addWeather,
  updateWeather,
  deleteWeather,
  searchWeather,
}
