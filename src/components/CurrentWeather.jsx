import React from 'react'

const CurrentWeather = ({data}) => {

  const weatherDescriptions = {
    0: "Clear Sky",
    1: "Mainly Clear",
    2: "Partly Cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing Rime Fog",
    51: "Light Drizzle",
    53: "Moderate Drizzle",
    55: "Dense Drizzle",
    56: "Light Freezing Drizzle",
    57: "Dense Freezing Drizzle",
    61: "Slight Rain",
    63: "Moderate Rain",
    65: "Heavy Rain",
    66: "Light Freezing Rain",
    67: "Heavy Freezing Rain",
    71: "Slight Snowfall",
    73: "Moderate Snowfall",
    75: "Heavy Snowfall",
    77: "Snow Grains",
    80: "Slight Rain Showers",
    81: "Moderate Rain Showers",
    82: "Violent Rain Showers",
    85: "Slight Snow Showers",
    86: "Heavy Snow Showers",
    95: "Thunderstorm",
    96: "Thunderstorm with Slight Hail",
    99: "Thunderstorm with Heavy Hail",
  };

  return (
    <div className='flex flex-col items-center gap-3'>
      <h1 className='font-bold text-3xl'>{data.city}</h1>
      <div className='flex'>
        <span className='text-9xl font-medium'>{Math.round(data.current.temperature_2m)}</span>
        <span className='text-5xl'>°</span>
      </div>

      <p className='font-bold text-2xl'>{weatherDescriptions[data.current.weather_code]}</p>
      <p className='text-gray-500'>Feels like {Math.round(data.current.apparent_temperature)}° wind {Math.round(data.current.wind_speed_10m)}km/h from the sea</p>
    </div>
  )
}

export default CurrentWeather