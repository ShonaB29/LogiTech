import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, MapPin, Trash2, Loader, CheckCircle } from "lucide-react";
import { api } from "../api";

const statusColor = {
  "Available": "bg-green-100 text-green-700",
  "On Trip": "bg-blue-100 text-blue-700",
  "Assigned": "bg-orange-100 text-orange-700",
};

const initForm = { driver: "", type: "Heavy", capacity: "", location: "" };

export default function Trucks() {
  const [trucks, setTrucks] = useState([]);
  const [form, setForm] = useState(initForm);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const load = () => api.getTrucks().then(setTrucks).catch(() => {});

  useEffect(() => { load(); }, []);

  const handleAdd = async () => {
    if (!form.driver || !form.capacity || !form.location) { setError("All fields are required."); return; }
    setSubmitting(true); setError(""); setSuccess("");
    try {
      await api.addTruck(form);
      setSuccess("Truck registered successfully!");
      setForm(initForm);
      load();
      setTimeout(() => setSuccess(""), 3000);
    } catch (e) { setError(e.message); }
    finally { setSubmitting(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm(`Remove truck ${id}?`)) return;
    await api.deleteTruck(id);
    load();
  };

  const handleStatus = async (id, status) => {
    await api.updateTruckStatus(id, status);
    load();
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-slate-800">Truck Fleet</h3>
          <p className="text-slate-500 text-sm mt-1">{trucks.length} trucks registered</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <AnimatePresence>
          {trucks.map((t, i) => (
            <motion.div key={t.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ delay: i * 0.05 }}
              whileHover={{ y: -4, boxShadow: "0 16px 40px rgba(0,0,0,0.1)" }}
              className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-2xl ${t.color} flex items-center justify-center text-white font-bold text-lg`}>{t.avatar}</div>
                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColor[t.status]}`}>{t.status}</span>
                  <button onClick={() => handleDelete(t.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              <h4 className="font-semibold text-slate-800">{t.driver}</h4>
              <p className="text-slate-400 text-sm font-mono">{t.id}</p>
              <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 gap-2 text-sm">
                <div><p className="text-slate-400 text-xs">Type</p><p className="font-medium text-slate-700">{t.type}</p></div>
                <div><p className="text-slate-400 text-xs">Capacity</p><p className="font-medium text-slate-700">{t.capacity}</p></div>
              </div>
              <div className="mt-3 flex items-center gap-1 text-slate-500 text-sm">
                <MapPin size={13} className="text-slate-400" />{t.location}
              </div>
              {t.status === "Available" && (
                <button onClick={() => handleStatus(t.id, "On Trip")}
                  className="mt-3 w-full py-2 text-xs font-medium bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-colors">
                  Mark On Trip
                </button>
              )}
              {t.status === "On Trip" && (
                <button onClick={() => handleStatus(t.id, "Available")}
                  className="mt-3 w-full py-2 text-xs font-medium bg-green-50 text-green-600 rounded-xl hover:bg-green-100 transition-colors">
                  Mark Available
                </button>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
        <h3 className="font-semibold text-slate-800 mb-5 flex items-center gap-2"><Plus size={18} className="text-blue-600" /> Add New Truck</h3>
        {error && <p className="mb-4 text-sm text-red-600 bg-red-50 px-4 py-2 rounded-xl">{error}</p>}
        {success && <p className="mb-4 text-sm text-green-600 bg-green-50 px-4 py-2 rounded-xl flex items-center gap-2"><CheckCircle size={14} />{success}</p>}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1.5">Driver Name</label>
            <input value={form.driver} onChange={e => setForm({ ...form, driver: e.target.value })} placeholder="Enter driver name"
              className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-700 outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-300" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1.5">Truck Type</label>
            <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}
              className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-700 outline-none focus:ring-2 focus:ring-blue-500 bg-white">
              {["Heavy", "Medium", "Light"].map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1.5">Capacity (Ton)</label>
            <input value={form.capacity} onChange={e => setForm({ ...form, capacity: e.target.value })} placeholder="e.g. 10"
              className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-700 outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-300" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1.5">Current Location</label>
            <input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} placeholder="e.g. Mumbai"
              className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-700 outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-300" />
          </div>
        </div>
        <motion.button whileTap={{ scale: 0.98 }} onClick={handleAdd} disabled={submitting}
          className="mt-5 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/30 transition-all flex items-center gap-2 disabled:opacity-70">
          {submitting ? <><Loader size={16} className="animate-spin" /> Registering...</> : "Register Truck"}
        </motion.button>
      </div>
    </motion.div>
  );
}
