import React from 'react'
import Searchbar from './components/Searchbar'
import CurrentWeather from './components/CurrentWeather'
import SunTimeline from './components/SunTimeline'
import HourlyForecast from './components/HourlyForecast'
import WeeklyForecast from './components/WeeklyForecast'
import WeatherAlert from './components/WeatherAlert'

const App = () => {
  return (
    <div className='w-full min-h-screen flex flex-col items-center p-5 bg-linear-to-b from-blue-300 via-orange-300 to-orange-50 overflow-y-auto gap-3'>
      <Searchbar />
      <CurrentWeather />
      <SunTimeline />
      <HourlyForecast />
      <WeeklyForecast />
      <WeatherAlert />
    </div>
  )
}

export default App