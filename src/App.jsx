import React from 'react'
import Navbar from './components/Navbar'
import CurrentWeather from './components/CurrentWeather'
import SunTimeline from './components/SunTimeline'

const App = () => {
  return (
    <div className='w-full h-screen flex flex-col items-center p-5 bg-gradient-to-b from-blue-300 via-orange-300 to-orange-50'>
      <Navbar />
      <CurrentWeather />
      <SunTimeline />
    </div>
  )
}

export default App