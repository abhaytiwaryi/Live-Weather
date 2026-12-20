
export default function WeeklyForecast({data}) {
  
  const days = data.daily.time.map((dateStr, index) => {
    return {
      day: index === 0 ? "Today" : new Date(dateStr).toLocaleDateString('en-US', {weekday: 'short'}),
      temp: Math.round(data.daily.temperature_2m_max[index]) + "°",
      height: "h-full",
      color: "bg-slate-400/50",
    }
  })

  const getBarHeight = (temp) => {
    if(temp < 10) return "h-1/3"
    if(temp <= 20) return "h-2/3"
      return "h-full"
  }
  const getBarColor = (temp) => {
    if(temp < 10) return "bg-blue-200"
    if(temp < 20) return "bg-red-200"
    if(temp < 30) return "bg-red-400"
      return "bg-red-600"
  }

  return (
    <div className="w-full">
      <div className="bg-white/30 backdrop-blur-md border border-white/50 rounded-3xl p-4 shadow-sm">
        {/* Card Header */}
        <div className="flex items-center justify-between text-xs mb-4">
          <span className="font-bold text-slate-800 text-sm">This week</span>
          <span className="text-slate-600">only Thursday needs you</span>
        </div>

        {/* 7-Day Columns */}
        <div className="flex justify-between items-end">
          {days.map((item) => (
            <div key={item.day} className="flex flex-col items-center gap-2">
              <span className="text-xs font-medium text-slate-700">{item.temp}</span>
              
              {/* Outer Thermometer Tube */}
              <div className="w-2 h-8 rounded-full bg-slate-300/60 overflow-hidden flex flex-col justify-end">
                {/* Inner Colored Bar */}
                <div className={`w-full rounded-full ${getBarHeight(parseInt(item.temp))} ${getBarColor(parseInt(item.temp))}`} />
              </div>

              <span className="text-slate-500 text-xs">
                {item.day}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}