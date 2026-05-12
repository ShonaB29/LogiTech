import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, Loader, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";

const statusColor = {
  "Pending": "bg-yellow-100 text-yellow-700",
  "Assigned": "bg-orange-100 text-orange-700",
  "In Transit": "bg-blue-100 text-blue-700",
  "Delivered": "bg-green-100 text-green-700",
};
const priorityColor = {
  "High": "bg-red-100 text-red-700",
  "Medium": "bg-yellow-100 text-yellow-700",
  "Low": "bg-green-100 text-green-700",
};
const initForm = { pickup: "", drop: "", weight: "", deadline: "", priority: "High", description: "" };

export default function Loads() {
  const [loads, setLoads] = useState([]);
  const [form, setForm] = useState(initForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const load = () => api.getLoads().then(setLoads).catch(() => {});
  useEffect(() => { load(); }, []);

  const handleAdd = async () => {
    if (!form.pickup || !form.drop || !form.weight || !form.deadline) { setError("All fields are required."); return; }
    setSubmitting(true); setError(""); setSuccess("");
    try {
      await api.addLoad(form);
      setSuccess("Load submitted successfully!");
      setForm(initForm);
      load();
      setTimeout(() => setSuccess(""), 3000);
    } catch (e) { setError(e.message); }
    finally { setSubmitting(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm(`Delete load ${id}?`)) return;
    await api.deleteLoad(id);
    load();
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-slate-800">Load Management</h3>
          <p className="text-slate-500 text-sm mt-1">{loads.length} loads in system</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50">
            <tr className="text-slate-400 text-xs uppercase">
              {["Load ID", "Pickup", "Drop", "Weight", "Deadline", "Priority", "Status", "Actions"].map(h => (
                <th key={h} className="px-5 py-4 text-left font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {loads.map((l, i) => (
                <motion.tr key={l.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: i * 0.04 }}
                  className="border-t border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-4 font-mono text-blue-600 font-medium">{l.id}</td>
                  <td className="px-5 py-4 text-slate-700">{l.pickup}</td>
                  <td className="px-5 py-4 text-slate-700">{l.drop}</td>
                  <td className="px-5 py-4 text-slate-600">{l.weight}</td>
                  <td className="px-5 py-4 text-slate-600">{l.deadline}</td>
                  <td className="px-5 py-4"><span className={`px-2.5 py-1 rounded-full text-xs font-medium ${priorityColor[l.priority]}`}>{l.priority}</span></td>
                  <td className="px-5 py-4"><span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColor[l.status]}`}>{l.status}</span></td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      {l.status === "Pending" && (
                        <button onClick={() => navigate("/matching", { state: { loadId: l.id } })}
                          className="text-blue-600 text-xs font-medium hover:underline">Match Truck</button>
                      )}
                      <button onClick={() => handleDelete(l.id)} className="p-1 rounded hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors">
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
        <h3 className="font-semibold text-slate-800 mb-5 flex items-center gap-2"><Plus size={18} className="text-blue-600" /> Add New Load</h3>
        {error && <p className="mb-4 text-sm text-red-600 bg-red-50 px-4 py-2 rounded-xl">{error}</p>}
        {success && <p className="mb-4 text-sm text-green-600 bg-green-50 px-4 py-2 rounded-xl flex items-center gap-2"><CheckCircle size={14} />{success}</p>}
        <div className="grid grid-cols-3 gap-4">
          {[
            { key: "pickup", label: "Pickup Location", placeholder: "e.g. Mumbai" },
            { key: "drop", label: "Drop Location", placeholder: "e.g. Delhi" },
            { key: "weight", label: "Weight (Ton)", placeholder: "e.g. 10" },
          ].map(({ key, label, placeholder }) => (
            <div key={key}>
              <label className="text-sm font-medium text-slate-700 block mb-1.5">{label}</label>
              <input value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} placeholder={placeholder}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-700 outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-300" />
            </div>
          ))}
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1.5">Deadline</label>
            <input type="date" value={form.deadline} onChange={e => setForm({ ...form, deadline: e.target.value })}
              className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-700 outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1.5">Priority</label>
            <select value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}
              className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-700 outline-none focus:ring-2 focus:ring-blue-500 bg-white">
              {["High", "Medium", "Low"].map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1.5">Description</label>
            <input value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Optional notes"
              className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-700 outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-300" />
          </div>
        </div>
        <motion.button whileTap={{ scale: 0.98 }} onClick={handleAdd} disabled={submitting}
          className="mt-5 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/30 transition-all flex items-center gap-2 disabled:opacity-70">
          {submitting ? <><Loader size={16} className="animate-spin" /> Submitting...</> : "Submit Load"}
        </motion.button>
      </div>
    </motion.div>
  );
}
