import { Wind } from 'lucide-react';
const Aqi = ({aqi}) => {
    const AQI = aqi;
    
    const aqiQuality = () => {
        if(aqi <= 50) return 'Good'
        if(aqi <= 100) return 'Moderate'
        if(aqi <= 150) return 'unhealthy for sensitive groups'
        if(aqi <= 200) return 'unhealthy'
        if(aqi <= 300) return 'very unhealthy'
         return 'Hazardous'
    }

  return (
    <div className='w-full p-4 flex flex-col rounded-3xl bg-white/30 border border-white/50 backdrop-blur-md shadow-sm gap-3'>
        <div className="flex justify-between">
            <h2 className='flex gap-2'><Wind color='#808080' />Air Quality</h2>
            <span className='text-xs px-2 py-1 rounded-full bg-green-200'>{aqiQuality(AQI)}</span>
        </div>

        <div className='flex flex-col'>
            <div className='flex gap-2 items-end'>
                <h1 className='text-4xl font-bold'>{AQI}</h1>
                <span className='text-gray-400 text-lg'>AQI</span>
            </div>
            <span className='text-gray-500'>Clean air • Great for outdoor activities</span>
        </div>

        <div className='relative w-full'>
            <div className='w-full h-2 rounded-full flex overflow-hidden'>
                <div className='flex-1 bg-green-400'></div>
                <div className='flex-1 bg-yellow-500'></div>
                <div className='flex-1 bg-orange-500'></div>
                <div className='flex-1 bg-red-500'></div>
                <div className='flex-1 bg-purple-500'></div>
            </div>
            <div className='absolute w-4 h-4 rounded-full top-1/2 bg-white border-2 border-green-500 -translate-x-1/2 -translate-y-1/2' style={{ left: `${(AQI / 400) * 100}%`}}></div>
        </div>
        
    </div>
  )
}

export default Aqi