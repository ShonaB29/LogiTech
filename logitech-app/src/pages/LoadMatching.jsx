import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { Zap, MapPin, Clock, Star, Navigation, CheckCircle, Loader, Weight } from "lucide-react";
import { api } from "../api";

const criteria = [
  { label: "Location Match", value: 95 },
  { label: "Capacity Fit", value: 88 },
  { label: "Cost Efficiency", value: 82 },
  { label: "Driver Rating", value: 91 },
];

export default function LoadMatching() {
  const location = useLocation();
  const navigate = useNavigate();
  const [loads, setLoads] = useState([]);
  const [selectedLoadId, setSelectedLoadId] = useState(location.state?.loadId || "");
  const [matchData, setMatchData] = useState(null);
  const [selected, setSelected] = useState(null);
  const [matching, setMatching] = useState(false);
  const [assigning, setAssigning] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    api.getLoads().then(d => {
      const pending = d.filter(l => l.status === "Pending");
      setLoads(pending);
      if (!selectedLoadId && pending.length > 0) setSelectedLoadId(pending[0].id);
    });
  }, []);

  const runMatch = async () => {
    if (!selectedLoadId) return;
    setMatching(true); setMatchData(null); setSelected(null); setMsg("");
    try {
      const data = await api.matchLoad(selectedLoadId);
      setMatchData(data);
    } catch (e) { setMsg(e.message); }
    finally { setMatching(false); }
  };

  const handleAssign = async () => {
    if (!selected || !matchData) return;
    setAssigning(true); setMsg("");
    try {
      await api.assignTruck(matchData.load.id, selected.id);
      setMsg(`✅ ${selected.id} successfully assigned to ${matchData.load.id}! Booking & Invoice created.`);
      setMatchData(null); setSelected(null);
      const pending = (await api.getLoads()).filter(l => l.status === "Pending");
      setLoads(pending);
      setSelectedLoadId(pending[0]?.id || "");
    } catch (e) { setMsg(`❌ ${e.message}`); }
    finally { setAssigning(false); }
  };

  const activeLoad = matchData?.load;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 space-y-6">
      {/* Load Selector */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-2 mb-3">
          <Zap size={18} className="text-blue-200" />
          <span className="text-blue-200 text-sm font-medium">AI Load Matching</span>
        </div>
        {activeLoad ? (
          <div className="grid grid-cols-4 gap-6">
            <div><p className="text-blue-200 text-xs mb-1">Load ID</p><p className="font-bold text-lg">{activeLoad.id}</p></div>
            <div><p className="text-blue-200 text-xs mb-1">Pickup</p><p className="font-semibold flex items-center gap-1"><MapPin size={14} />{activeLoad.pickup}</p></div>
            <div><p className="text-blue-200 text-xs mb-1">Drop</p><p className="font-semibold flex items-center gap-1"><MapPin size={14} />{activeLoad.drop}</p></div>
            <div><p className="text-blue-200 text-xs mb-1">Weight / Deadline</p><p className="font-semibold">{activeLoad.weight} · {activeLoad.deadline}</p></div>
          </div>
        ) : (
          <p className="text-blue-200">Select a load and run AI matching to find the best truck.</p>
        )}
      </div>

      {/* Filters + Run */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-slate-600">Select Load:</span>
          <select value={selectedLoadId} onChange={e => { setSelectedLoadId(e.target.value); setMatchData(null); setSelected(null); }}
            className="px-3 py-2 bg-slate-100 rounded-xl text-sm text-slate-700 outline-none focus:ring-2 focus:ring-blue-500">
            {loads.length === 0 && <option value="">No pending loads</option>}
            {loads.map(l => <option key={l.id} value={l.id}>{l.id} — {l.pickup} → {l.drop} ({l.weight})</option>)}
          </select>
          <motion.button whileTap={{ scale: 0.97 }} onClick={runMatch} disabled={matching || !selectedLoadId}
            className="ml-auto px-5 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm font-medium rounded-xl hover:shadow-lg hover:shadow-blue-500/30 transition-all flex items-center gap-2 disabled:opacity-60">
            {matching ? <><Loader size={14} className="animate-spin" /> Matching...</> : <><Zap size={14} /> Run AI Match</>}
          </motion.button>
        </div>
      </div>

      {msg && (
        <div className={`p-4 rounded-xl text-sm font-medium ${msg.startsWith("✅") ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>{msg}</div>
      )}

      {matchData && (
        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 space-y-4">
            <h3 className="font-semibold text-slate-800">Matching Results ({matchData.trucks.length} trucks found)</h3>
            {matchData.trucks.length === 0 && (
              <div className="bg-white rounded-2xl border border-slate-100 p-8 text-center text-slate-500">
                No available trucks found for this load.
              </div>
            )}
            {matchData.trucks.map((t, i) => (
              <motion.div key={t.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                whileHover={{ y: -2, boxShadow: "0 12px 30px rgba(0,0,0,0.08)" }}
                onClick={() => setSelected(t)}
                className={`bg-white rounded-2xl border-2 p-5 cursor-pointer transition-all ${selected?.id === t.id ? "border-blue-500" : "border-slate-100"}`}>
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                    {t.driver.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-slate-800">{t.driver}</h4>
                      {t.badge === "best" && (
                        <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-bold rounded-full flex items-center gap-1">
                          <Star size={10} fill="currentColor" /> BEST MATCH
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-sm text-slate-500">
                      <span>{t.id}</span><span>·</span><span>{t.type}</span><span>·</span><span>{t.capacity}</span>
                      <span>·</span><span className="flex items-center gap-1"><MapPin size={12} />{t.location}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${t.score >= 90 ? "text-green-600" : t.score >= 75 ? "text-blue-600" : "text-slate-600"}`}>{t.score}%</div>
                    <div className="text-xs text-slate-400">Match Score</div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-4 gap-3">
                  {[
                    { icon: Navigation, label: "Distance", val: t.distance },
                    { icon: Clock, label: "ETA", val: t.eta },
                    { icon: Weight, label: "Capacity", val: t.capacity },
                    { icon: CheckCircle, label: "Cost", val: `₹${t.cost.toLocaleString()}` },
                  ].map(({ icon: Icon, label, val }) => (
                    <div key={label} className="bg-slate-50 rounded-xl p-3 text-center">
                      <Icon size={14} className="text-slate-400 mx-auto mb-1" />
                      <p className="text-xs text-slate-400">{label}</p>
                      <p className="text-sm font-semibold text-slate-700">{val}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-3 w-full bg-slate-100 rounded-full h-1.5">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${t.score}%` }} transition={{ delay: i * 0.1 + 0.3, duration: 0.8 }}
                    className={`h-1.5 rounded-full ${t.score >= 90 ? "bg-green-500" : t.score >= 75 ? "bg-blue-500" : "bg-slate-400"}`} />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="relative h-48 bg-gradient-to-br from-slate-100 to-blue-50 flex items-center justify-center">
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle, #3b82f6 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
                <div className="flex items-center gap-12">
                  <div className="text-center">
                    <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white mx-auto mb-1"><MapPin size={16} /></div>
                    <p className="text-xs font-semibold text-slate-700">{activeLoad.pickup}</p>
                  </div>
                  <div className="border-t-2 border-dashed border-blue-400 w-16 relative">
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-lg">🚛</div>
                  </div>
                  <div className="text-center">
                    <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center text-white mx-auto mb-1"><MapPin size={16} /></div>
                    <p className="text-xs font-semibold text-slate-700">{activeLoad.drop}</p>
                  </div>
                </div>
              </div>
              <div className="p-4 grid grid-cols-2 gap-3">
                <div className="bg-slate-50 rounded-xl p-3 text-center"><p className="text-xs text-slate-400">Weight</p><p className="font-bold text-slate-800">{activeLoad.weight}</p></div>
                <div className="bg-slate-50 rounded-xl p-3 text-center"><p className="text-xs text-slate-400">Deadline</p><p className="font-bold text-slate-800">{activeLoad.deadline}</p></div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
              <h4 className="font-semibold text-slate-800 mb-4">Matching Criteria</h4>
              <div className="space-y-3">
                {criteria.map(c => (
                  <div key={c.label}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-600">{c.label}</span>
                      <span className="font-semibold text-slate-800">{c.value}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${c.value}%` }} transition={{ duration: 0.8 }}
                        className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-blue-600" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-violet-600 to-purple-700 rounded-2xl p-5 text-white">
              <div className="flex items-center gap-2 mb-3">
                <Zap size={16} className="text-violet-200" />
                <span className="text-violet-200 text-sm font-medium">AI Recommendation</span>
              </div>
              {matchData.trucks[0] ? (
                <p className="text-sm leading-relaxed">
                  <strong>{matchData.trucks[0].id} ({matchData.trucks[0].driver})</strong> is the optimal match with a {matchData.trucks[0].score}% score.
                  {selected && selected.id !== matchData.trucks[0].id && ` You selected ${selected.id} (${selected.score}%).`}
                </p>
              ) : <p className="text-sm">No available trucks found.</p>}
              <motion.button whileTap={{ scale: 0.97 }} onClick={handleAssign}
                disabled={!selected || assigning}
                className="mt-4 w-full py-2.5 bg-white text-violet-700 font-semibold text-sm rounded-xl hover:bg-violet-50 transition-colors flex items-center justify-center gap-2 disabled:opacity-60">
                {assigning ? <><Loader size={14} className="animate-spin" /> Assigning...</> : selected ? `Assign ${selected.id}` : "Select a Truck First"}
              </motion.button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
