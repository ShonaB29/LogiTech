import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { BookOpen, Loader } from "lucide-react";
import { api } from "../api";

const statusColor = {
  "Confirmed": "bg-green-100 text-green-700",
  "In Progress": "bg-blue-100 text-blue-700",
  "Completed": "bg-slate-100 text-slate-600",
  "Cancelled": "bg-red-100 text-red-700",
};

export default function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [updating, setUpdating] = useState(null);

  const load = () => api.getBookings().then(setBookings).catch(() => {});
  useEffect(() => { load(); }, []);

  const handleStatus = async (id, status) => {
    setUpdating(id);
    try { await api.updateBookingStatus(id, status); load(); }
    catch (e) { alert(e.message); }
    finally { setUpdating(null); }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 space-y-6">
      <div>
        <h3 className="text-xl font-bold text-slate-800">Bookings</h3>
        <p className="text-slate-500 text-sm mt-1">{bookings.length} bookings</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {bookings.map((b, i) => (
          <motion.div key={b.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            whileHover={{ y: -3, boxShadow: "0 12px 30px rgba(0,0,0,0.08)" }}
            className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                  <BookOpen size={18} className="text-blue-600" />
                </div>
                <div>
                  <p className="font-bold text-slate-800">{b.id}</p>
                  <p className="text-slate-400 text-xs">{b.date}</p>
                </div>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusColor[b.status]}`}>{b.status}</span>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {[
                { label: "Load", val: b.load },
                { label: "Truck", val: b.truck },
                { label: "Driver", val: b.driver },
                { label: "Route", val: `${b.from} → ${b.to}` },
              ].map(({ label, val }) => (
                <div key={label} className="bg-slate-50 rounded-xl p-3">
                  <p className="text-xs text-slate-400">{label}</p>
                  <p className="font-semibold text-slate-700 text-sm">{val}</p>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              {b.status === "Confirmed" && (
                <button onClick={() => handleStatus(b.id, "In Progress")} disabled={updating === b.id}
                  className="flex-1 py-2 text-xs font-medium bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-colors flex items-center justify-center gap-1">
                  {updating === b.id ? <Loader size={12} className="animate-spin" /> : null} Start Trip
                </button>
              )}
              {b.status === "In Progress" && (
                <button onClick={() => handleStatus(b.id, "Completed")} disabled={updating === b.id}
                  className="flex-1 py-2 text-xs font-medium bg-green-50 text-green-600 rounded-xl hover:bg-green-100 transition-colors flex items-center justify-center gap-1">
                  {updating === b.id ? <Loader size={12} className="animate-spin" /> : null} Mark Delivered
                </button>
              )}
              {b.status === "Confirmed" && (
                <button onClick={() => handleStatus(b.id, "Cancelled")} disabled={updating === b.id}
                  className="flex-1 py-2 text-xs font-medium bg-red-50 text-red-500 rounded-xl hover:bg-red-100 transition-colors">
                  Cancel
                </button>
              )}
              {b.status === "Completed" && (
                <div className="flex-1 py-2 text-xs font-medium text-center text-slate-400">Delivery Complete ✅</div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
