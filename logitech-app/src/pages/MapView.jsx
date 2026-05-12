import { motion } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";

const markers = [
  { city: "Mumbai", x: 22, y: 58, trucks: 3, color: "bg-blue-500" },
  { city: "Delhi", x: 38, y: 22, trucks: 2, color: "bg-green-500" },
  { city: "Bangalore", x: 35, y: 72, trucks: 2, color: "bg-purple-500" },
  { city: "Chennai", x: 42, y: 75, trucks: 1, color: "bg-orange-500" },
  { city: "Hyderabad", x: 38, y: 62, trucks: 2, color: "bg-red-500" },
  { city: "Pune", x: 25, y: 62, trucks: 2, color: "bg-teal-500" },
];

export default function MapView() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-slate-800">Live Map View</h3>
        <div className="flex items-center gap-3">
          {[["bg-blue-500", "On Trip"], ["bg-green-500", "Available"], ["bg-orange-500", "Assigned"]].map(([c, l]) => (
            <div key={l} className="flex items-center gap-1.5 text-sm text-slate-600">
              <div className={`w-3 h-3 rounded-full ${c}`} />{l}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <div className="col-span-3 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden" style={{ height: 520 }}>
          {/* Map Background */}
          <div className="relative w-full h-full bg-gradient-to-br from-blue-50 via-slate-100 to-green-50">
            {/* Grid pattern */}
            <div className="absolute inset-0 opacity-30"
              style={{ backgroundImage: "linear-gradient(#cbd5e1 1px, transparent 1px), linear-gradient(90deg, #cbd5e1 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
            {/* India outline approximation */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-72 h-80 opacity-20">
                <div className="absolute inset-0 border-4 border-slate-400 rounded-b-full rounded-t-lg" style={{ clipPath: "polygon(20% 0%, 80% 0%, 95% 20%, 100% 50%, 85% 80%, 60% 100%, 40% 100%, 15% 80%, 0% 50%, 5% 20%)" }} />
              </div>
            </div>
            {/* Markers */}
            {markers.map((m, i) => (
              <motion.div key={m.city} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.1, type: "spring" }}
                className="absolute cursor-pointer group"
                style={{ left: `${m.x + 15}%`, top: `${m.y}%` }}>
                <div className={`w-8 h-8 rounded-full ${m.color} flex items-center justify-center text-white shadow-lg`}>
                  <MapPin size={14} />
                </div>
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-slate-900 text-white text-xs px-2 py-1 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                  {m.city} · {m.trucks} trucks
                </div>
                {/* Pulse */}
                <div className={`absolute inset-0 rounded-full ${m.color} opacity-30 animate-ping`} />
              </motion.div>
            ))}
            {/* Route lines */}
            <svg className="absolute inset-0 w-full h-full" style={{ pointerEvents: "none" }}>
              <line x1="37%" y1="30%" x2="40%" y2="65%" stroke="#3b82f6" strokeWidth="2" strokeDasharray="6,4" opacity="0.5" />
              <line x1="40%" y1="65%" x2="50%" y2="78%" stroke="#10b981" strokeWidth="2" strokeDasharray="6,4" opacity="0.5" />
              <line x1="37%" y1="30%" x2="37%" y2="65%" stroke="#f59e0b" strokeWidth="2" strokeDasharray="6,4" opacity="0.5" />
            </svg>
            <div className="absolute bottom-4 right-4 bg-white rounded-xl shadow-sm border border-slate-100 p-3">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Navigation size={14} className="text-blue-600" />
                <span className="font-medium">Live Tracking</span>
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              </div>
            </div>
          </div>
        </div>

        {/* Side Panel */}
        <div className="space-y-3">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
            <h4 className="font-semibold text-slate-800 mb-3">Active Routes</h4>
            <div className="space-y-3">
              {[
                { from: "Mumbai", to: "Delhi", truck: "TRK-001", progress: 65 },
                { from: "Delhi", to: "Bangalore", truck: "TRK-003", progress: 40 },
                { from: "Hyderabad", to: "Pune", truck: "TRK-005", progress: 80 },
              ].map(r => (
                <div key={r.truck} className="p-3 bg-slate-50 rounded-xl">
                  <div className="flex justify-between text-xs text-slate-500 mb-1">
                    <span className="font-medium text-slate-700">{r.truck}</span>
                    <span>{r.progress}%</span>
                  </div>
                  <p className="text-xs text-slate-500 mb-2">{r.from} → {r.to}</p>
                  <div className="w-full bg-slate-200 rounded-full h-1.5">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${r.progress}%` }} transition={{ duration: 1 }}
                      className="h-1.5 rounded-full bg-blue-500" />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
            <h4 className="font-semibold text-slate-800 mb-3">City Summary</h4>
            <div className="space-y-2">
              {markers.map(m => (
                <div key={m.city} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className={`w-2.5 h-2.5 rounded-full ${m.color}`} />
                    <span className="text-slate-600">{m.city}</span>
                  </div>
                  <span className="font-semibold text-slate-800">{m.trucks} trucks</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
