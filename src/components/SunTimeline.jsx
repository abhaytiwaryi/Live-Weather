export default function SunTimeline({data}) {
  const toMinutes = (timeStr) => {
  const [hours, minutes] = timeStr.split(":").map(Number);
  return hours * 60 + minutes;
  };

  const sunriseMin = toMinutes(data.daily.sunrise[0].split("T")[1]);
  const sunsetMin = toMinutes(data.daily.sunset[0].split("T")[1]);
  const currentMin = toMinutes(data.current.time.split("T")[1]);

  const rawProgress = (currentMin - sunriseMin) / (sunsetMin - sunriseMin);
  const t = Math.max(0, Math.min(1, rawProgress));

  const cx = t * 300;
  const cy = 30 + 15 * Math.cos(2 * Math.PI * t);

  const UV = data.daily.uv_index_clear_sky_max[0];

  const getUvLabel = () => {
    if(UV <= 2) return "Low sun";
    if(UV <= 5) return "Mild sun";
    if(UV <= 7) return "High sun";
    return "Very high sun";
  };
  return (
    <div className="w-full max-w-md mx-auto mt-6 px-4">
      {/* 1. The SVG Canvas for the curved sun path */}
      <svg viewBox="0 0 300 60" className="w-full h-16 overflow-visible">
        {/* The smooth S-wave line */}
        <path
          d="M 0 45 Q 40 45, 75 30 T 150 15 T 225 30 T 300 45"
          fill="none"
          stroke="#1e293b"
          strokeWidth="1.5"
        />
        
        {/* The glowing orange sun dot */}
        <circle
          cx={cx}
          cy={cy}
          r="4.5"
          fill="#f97316"
          className="drop-shadow-sm"
        />
      </svg>

      {/* 2. The bottom row with Sunrise, UV info, and Sunset */}
      <div className="flex items-center justify-between text-xs text-slate-800 -mt-2">
        <div>
          <p className="font-bold text-sm">{data.daily.sunrise[0].split("T")[1]}</p>
          <p className="text-slate-600">Sunrise</p>
        </div>

        <div className="flex items-center gap-1.5 font-medium">
          <span>☀️</span>
          <span>{getUvLabel()}, UV {UV}</span>
        </div>

        <div className="text-right">
          <p className="font-bold text-sm">{data.daily.sunset[0].split("T")[1]}</p>
          <p className="text-slate-600">Sunset</p>
        </div>
      </div>
    </div>
  );
}