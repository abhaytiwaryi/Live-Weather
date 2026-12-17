
export default function WeeklyForecast() {
  const days = [
    { day: "Today", temp: "21°", height: "h-3/4", color: "bg-slate-600" },
    { day: "Wed", temp: "23°", height: "h-full", color: "bg-slate-400/50" },
    { day: "Thu", temp: "19°", height: "h-1/2", color: "bg-gradient-to-b from-orange-400 to-red-500" },
    { day: "Fri", temp: "20°", height: "h-full", color: "bg-slate-400/50" },
    { day: "Sat", temp: "24°", height: "h-full", color: "bg-slate-400/50" },
    { day: "Sun", temp: "25°", height: "h-full", color: "bg-slate-400/50" },
    { day: "Mon", temp: "22°", height: "h-full", color: "bg-slate-400/50" },
  ];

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
                <div className={`w-full rounded-full ${item.height} ${item.color}`} />
              </div>

              <span className={`text-xs ${item.day === "Thu" ? "font-bold text-red-500" : "text-slate-600"}`}>
                {item.day}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}