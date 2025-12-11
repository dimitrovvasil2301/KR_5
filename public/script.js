const API_KEY = "demo-key-12345"
const API_URL = "/api/weather"

// Переключение вкладок
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const tabName = btn.dataset.tab

    // Удаляем активный класс со всех кнопок и контента
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"))
    document.querySelectorAll(".tab-content").forEach((c) => c.classList.remove("active"))

    // Добавляем активный класс
    btn.classList.add("active")
    document.getElementById(tabName).classList.add("active")

    // Загружаем погоду при переходе на вкладку просмотра
    if (tabName === "view") {
      loadWeather()
    }
  })
})

// Загрузить погоду при загрузке страницы
document.addEventListener("DOMContentLoaded", loadWeather)

// Обработчик формы добавления
document.getElementById("add-form").addEventListener("submit", async (e) => {
  e.preventDefault()

  const city = document.getElementById("city-input").value
  const temperature = Number.parseInt(document.getElementById("temp-input").value)
  const condition = document.getElementById("condition-input").value
  const humidity = Number.parseInt(document.getElementById("humidity-input").value) || 50

  try {
    const response = await fetch(`${API_URL}?api_key=${API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ city, temperature, condition, humidity }),
    })

    const data = await response.json()

    if (response.ok) {
      showMessage(`✅ ${data.message}`, "success")
      document.getElementById("add-form").reset()
      loadWeather()
    } else {
      showMessage(`❌ ${data.error}`, "error")
    }
  } catch (error) {
    showMessage(`❌ Ошибка: ${error.message}`, "error")
  }
})

// Загрузить все города
async function loadWeather() {
  try {
    const response = await fetch(`${API_URL}?api_key=${API_KEY}`)
    const data = await response.json()

    if (data.success) {
      displayWeather(data.data)
    }
  } catch (error) {
    console.error("Ошибка при загрузке:", error)
  }
}

// Отобразить карточки погоды
function displayWeather(weather) {
  const container = document.getElementById("weather-list")
  container.innerHTML = ""

  weather.forEach((item) => {
    const card = document.createElement("div")
    card.className = "weather-card"
    card.innerHTML = `
      <h3>${item.city}</h3>
      <div class="weather-info">
        <label>🌡️ Температура:</label>
        <span>${item.temperature}°C</span>
      </div>
      <div class="weather-info">
        <label>☁️ Условия:</label>
        <span>${item.condition}</span>
      </div>
      <div class="weather-info">
        <label>💧 Влажность:</label>
        <span>${item.humidity}%</span>
      </div>
      <div class="weather-info">
        <label>💨 Ветер:</label>
        <span>${item.windSpeed} км/ч</span>
      </div>
      <div class="weather-actions">
        <button class="btn btn-edit" onclick="editWeather('${item.city}')">Редактировать</button>
        <button class="btn btn-delete" onclick="deleteWeather('${item.city}')">Удалить</button>
      </div>
    `
    container.appendChild(card)
  })
}

// Удалить город
async function deleteWeather(city) {
  if (!confirm(`Удалить "${city}"?`)) return

  try {
    const response = await fetch(`${API_URL}/${city}?api_key=${API_KEY}`, {
      method: "DELETE",
    })

    const data = await response.json()

    if (response.ok) {
      showMessage(`✅ ${data.message}`, "success")
      loadWeather()
    } else {
      showMessage(`❌ ${data.error}`, "error")
    }
  } catch (error) {
    showMessage(`❌ Ошибка: ${error.message}`, "error")
  }
}

// Редактировать город
async function editWeather(city) {
  const newTemp = prompt(`Новая температура для ${city}:`)
  if (newTemp === null) return

  try {
    const response = await fetch(`${API_URL}/${city}?api_key=${API_KEY}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ temperature: Number.parseInt(newTemp) }),
    })

    const data = await response.json()

    if (response.ok) {
      showMessage(`✅ ${data.message}`, "success")
      loadWeather()
    } else {
      showMessage(`❌ ${data.error}`, "error")
    }
  } catch (error) {
    showMessage(`❌ Ошибка: ${error.message}`, "error")
  }
}

// Поиск по параметрам
async function searchWeather() {
  const minTemp = document.getElementById("min-temp").value
  const maxTemp = document.getElementById("max-temp").value
  const condition = document.getElementById("search-condition").value

  let url = `${API_URL}/search/advanced?api_key=${API_KEY}`
  if (minTemp) url += `&minTemp=${minTemp}`
  if (maxTemp) url += `&maxTemp=${maxTemp}`
  if (condition) url += `&condition=${condition}`

  try {
    const response = await fetch(url)
    const data = await response.json()

    const resultsContainer = document.getElementById("search-results")
    if (data.data.length > 0) {
      displayWeather(data.data)
      resultsContainer.innerHTML = ""
      data.data.forEach((item) => {
        const card = document.createElement("div")
        card.className = "weather-card"
        card.innerHTML = `
          <h3>${item.city}</h3>
          <div class="weather-info">
            <label>🌡️ Температура:</label>
            <span>${item.temperature}°C</span>
          </div>
          <div class="weather-info">
            <label>☁️ Условия:</label>
            <span>${item.condition}</span>
          </div>
        `
        resultsContainer.appendChild(card)
      })
    } else {
      resultsContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">Результаты не найдены</p>'
    }
  } catch (error) {
    showMessage(`❌ Ошибка поиска: ${error.message}`, "error")
  }
}

// Показать сообщение
function showMessage(msg, type) {
  const message = document.createElement("div")
  message.className = `message ${type}`
  message.textContent = msg

  const mainContent = document.querySelector(".main-content")
  mainContent.insertBefore(message, mainContent.firstChild)

  setTimeout(() => message.remove(), 4000)
}
