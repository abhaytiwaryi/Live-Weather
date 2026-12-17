import { Sun, Cloud, CloudRain } from 'lucide-react'
import React from 'react'

const HourlyForecast = ({data}) => {
   const currentHour = data.current.time.slice(0, 13);
  const startIndex = data.hourly.time.findIndex((t) => t.startsWith(currentHour));

const hourlyData = [0, 3, 6, 9, 12, 15].map((offset) => {
  const index = startIndex + offset;
  return {
    temp: Math.round(data.hourly.temperature_2m[index]) + "°",
    time: offset === 0 ? "Now" : data.hourly.time[index].split("T")[1].slice(0, 2),
    code: data.hourly.weather_code[index],
  };

});

 const getWeatherIcon = (code) => {
    if(code === 0) return <Sun size={20} color='#000000'/>
    if(code <= 3) return <Cloud size={20} color='#000000'/>
    return <CloudRain size={20} color='#000000'/>
  }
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
                {getWeatherIcon(item.code)}
                <p>{item.time}</p>
                </div>
            ))}
        </div>
    </div>
  )
}

export default HourlyForecast