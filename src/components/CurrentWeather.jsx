import React from 'react'

const CurrentWeather = () => {
  return (
    <div className='flex flex-col items-center gap-3'>
        <h1 className='font-bold text-3xl'>Nalanda</h1>
        <div className='flex'>
            <span className='text-9xl font-medium'>19</span>
            <span className='text-5xl'>°</span>
        </div>

        <p className='font-bold text-2xl'>Clear and Calm</p>
        <p className='text-gray-500'>Feels like 17° wind 9 km/h from the sea</p>
    </div>
  )
}

export default CurrentWeather