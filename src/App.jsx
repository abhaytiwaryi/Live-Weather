import React, { useEffect, useState } from 'react'
import Searchbar from './components/Searchbar'
import CurrentWeather from './components/CurrentWeather'
import SunTimeline from './components/SunTimeline'
import HourlyForecast from './components/HourlyForecast'
import WeeklyForecast from './components/WeeklyForecast'
import WeatherAlert from './components/WeatherAlert'
import { Loader } from 'lucide-react'
import Aqi from './components/Aqi'

const App = () => {
  const [weatherData, setWeatherData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [aqiData, setAqiData] = useState(null)

  const fetchWeather = async (cityName) => {
    try{
      setLoading(true)
      setError('')

      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1`
      )

      const geoData = await geoRes.json();

      if(!geoData.results || geoData.results.length === 0) {
        setError('No search found')
        setLoading(false)
        return
      }

      const {longitude, latitude, name} = geoData.results[0]

      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,apparent_temperature,wind_speed_10m,weather_code&hourly=temperature_2m,weather_code&daily=temperature_2m_max,sunrise,sunset&timezone=auto&daily=uv_index_clear_sky_max`
      )
      const data = await weatherRes.json()

      const aqiRes = await fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${latitude}&longitude=${longitude}&current=us_aqi&timezone=auto`)

      const aqiData = await aqiRes.json()
      setAqiData(aqiData.current.us_aqi);
      
      

      setWeatherData({city: name, ...data})
    } catch (err) {
      setError("something went wrong. Please try again.")
    } finally{
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchWeather('Jaisalmer')
  }, [])
  return (
    <div className='w-full min-h-screen bg-linear-to-b from-blue-300 via-orange-300 to-orange-50 flex justify-center items-center'>
      <div className='md:w-100 md:h-screen rounded-2xl scrollbar-none flex flex-col items-center p-5 bg-linear-to-b from-blue-300 via-orange-300 to-orange-50 overflow-y-auto gap-3 shadow-lg'>
        <Searchbar onSearch={fetchWeather} error={error} />
        {loading ? (
          <Loader size={50} color="#000000" strokeWidth={2.25}/>
        ) : (
          weatherData && (
            <>
              <CurrentWeather data={weatherData} />
              <SunTimeline data={weatherData}/>
              <HourlyForecast data={weatherData}/>
              <WeeklyForecast data={weatherData}/>
              <Aqi aqi={aqiData}/>
              <WeatherAlert data={weatherData}/>
            </>
          )
        )}
        
      </div>
    </div>
  )
}

export default App