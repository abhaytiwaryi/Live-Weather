import { Sun } from 'lucide-react'
import React from 'react'

const HourlyForecast = () => {
    const hourlyData = [
    { temp: '19°', time: 'Now' },
    { temp: '22°', time: '12' },
    { temp: '23°', time: '15' },
    { temp: '21°', time: '18' },
    { temp: '17°', time: '21' },
    { temp: '15°', time: '00' },
  ]
  return (
    <div className='w-full flex flex-col rounded-3xl bg-white/30 backdrop-blur-md border border-white/50'>
        <div className='flex justify-between p-3'>
            <h1 className='font-bold'>Today</h1>
            <span className='text-gray-500 text-sm'>Clear all day, cooler after 21</span>
        </div>

        <div className='flex justify-between'>
            {hourlyData.map((item) => (
                <div key={item.time} className='flex flex-col justify-between p-4 text-xs gap-2 items-center'>
                <span>{item.temp}</span>
                <Sun size={20} color='#000000'/>
                <p>{item.time}</p>
                </div>
            ))}
        </div>
    </div>
  )
}

export default HourlyForecast