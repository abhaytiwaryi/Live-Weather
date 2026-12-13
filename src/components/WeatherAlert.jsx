import React from 'react'

const WeatherAlert = () => {
  return (
    <div className='w-full p-4 bg-linear-to-b from-orange-200 to-orange-50 rounded-3xl border border-orange-600/30 backdrop-blur-md'>
        <span className='text-orange-600'>🟠 Thursday, 17:40</span>

        <div>
            <h1 className='font-bold'>Severe thunderstorm with hail</h1>
            <p className='text-gray-400'>
                Hail to 3cm, gusts 90 km/h. One ping, two hours before it hits
            </p>
        </div>
    </div>
  )
}

export default WeatherAlert