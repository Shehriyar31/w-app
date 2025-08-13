import { useState, useEffect } from 'react'
import './App.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import bgVideo from './assets/bg.mp4'

function App() {
  const [weather, setWeather] = useState(null)
  const [city, setCity] = useState('Pakistan')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const API_KEY = '0090d2a7a7cf2911d6148f0fcc159ad0'

  const fetchWeather = async (cityName) => {
    setLoading(true)
    setError('')
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
      )
      if (!response.ok) throw new Error('City not found')
      const data = await response.json()
      setWeather(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchWeather('Pakistan')
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    const searchCity = city.trim() || 'Pakistan'
    fetchWeather(searchCity)
  }

  return (
    <div className="app">
      <video className="bg-video" autoPlay muted loop>
        <source src={bgVideo} type="video/mp4" />
      </video>
      
      <div className="overlay"></div>
      
      <div className="content">
        <h1 className="title">Weather App</h1>
        
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name..."
            className="search-input"
          />
          <button type="submit" className="search-btn">
            Search
          </button>
        </form>
        
        {loading && <div className="loading">Loading...</div>}
        {error && <div className="error">{error}</div>}
        {/* lahore1234 */}
        
        {weather && (
          <div className="weather-card">
            <div className="weather-header">
              <h2>{weather.name}, {weather.sys.country}</h2>
              <div className="weather-icon">
                <i className={`bi ${
                  weather.weather[0].main === 'Clear' ? 'bi-sun-fill' :
                  weather.weather[0].main === 'Clouds' ? 'bi-cloud-fill' :
                  weather.weather[0].main === 'Rain' ? 'bi-cloud-rain-fill' :
                  weather.weather[0].main === 'Snow' ? 'bi-cloud-snow-fill' :
                  weather.weather[0].main === 'Thunderstorm' ? 'bi-cloud-lightning-fill' :
                  weather.weather[0].main === 'Drizzle' ? 'bi-cloud-drizzle-fill' :
                  weather.weather[0].main === 'Mist' || weather.weather[0].main === 'Fog' ? 'bi-cloud-fog-fill' : 'bi-sun'
                }`}></i>
              </div>
            </div>
            
            <div className="weather-main">
              <div className="temperature">{Math.round(weather.main.temp)}°C</div>
              <div className="description">{weather.weather[0].description}</div>
            </div>
            
            <div className="weather-details">
              <div className="detail">
                <span>Feels like</span>
                <span>{Math.round(weather.main.feels_like)}°C</span>
              </div>
              <div className="detail">
                <span>Humidity</span>
                <span>{weather.main.humidity}%</span>
              </div>
              <div className="detail">
                <span>Wind</span>
                <span>{weather.wind.speed} m/s</span>
              </div>
              <div className="detail">
                <span>Pressure</span>
                <span>{weather.main.pressure} hPa</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
