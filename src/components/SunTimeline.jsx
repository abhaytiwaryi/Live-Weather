export default function SunTimeline() {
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
          cx="75"
          cy="30"
          r="4.5"
          fill="#f97316"
          className="drop-shadow-sm"
        />
      </svg>

      {/* 2. The bottom row with Sunrise, UV info, and Sunset */}
      <div className="flex items-center justify-between text-xs text-slate-800 -mt-2">
        <div>
          <p className="font-bold text-sm">7:31</p>
          <p className="text-slate-600">Sunrise</p>
        </div>

        <div className="flex items-center gap-1.5 font-medium">
          <span>☀️</span>
          <span>Mild sun, UV 3</span>
        </div>

        <div className="text-right">
          <p className="font-bold text-sm">19:08</p>
          <p className="text-slate-600">Sunset</p>
        </div>
      </div>
    </div>
  );
}