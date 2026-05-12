import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Truck, Package, DollarSign, Navigation, ArrowUpRight } from "lucide-react";
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import KpiCard from "../components/KpiCard";
import { api } from "../api";

const statusColor = {
  "Available": "bg-green-100 text-green-700",
  "On Trip": "bg-blue-100 text-blue-700",
  "Assigned": "bg-orange-100 text-orange-700",
  "Pending": "bg-yellow-100 text-yellow-700",
  "In Transit": "bg-blue-100 text-blue-700",
  "Delivered": "bg-green-100 text-green-700",
};
const priorityColor = {
  "High": "bg-red-100 text-red-700",
  "Medium": "bg-yellow-100 text-yellow-700",
  "Low": "bg-green-100 text-green-700",
};
const revenueData = [
  { month: "Jan", revenue: 32000 }, { month: "Feb", revenue: 38000 },
  { month: "Mar", revenue: 29000 }, { month: "Apr", revenue: 42000 },
  { month: "May", revenue: 39000 }, { month: "Jun", revenue: 45000 },
];
const loadDistribution = [
  { name: "Assigned", value: 35, color: "#3b82f6" },
  { name: "In Transit", value: 40, color: "#10b981" },
  { name: "Pending", value: 25, color: "#f59e0b" },
];

export default function Dashboard() {
  const [kpi, setKpi] = useState({ totalTrucks: 0, activeLoads: 0, totalRevenue: 0, distanceCovered: 0 });
  const [trucks, setTrucks] = useState([]);
  const [loads, setLoads] = useState([]);
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    api.getDashboard().then(setKpi).catch(() => {});
    api.getTrucks().then(setTrucks).catch(() => {});
    api.getLoads().then(setLoads).catch(() => {});
    api.getActivities().then(setActivities).catch(() => {});
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 space-y-6">
      <div className="grid grid-cols-4 gap-4">
        <KpiCard icon={Truck} label="Total Trucks" value={kpi.totalTrucks} sub="↑ 2 this month" color="text-blue-600" bg="bg-blue-50" />
        <KpiCard icon={Package} label="Active Loads" value={kpi.activeLoads} sub="↑ 3 this week" color="text-emerald-600" bg="bg-emerald-50" />
        <KpiCard icon={DollarSign} label="Total Revenue" value={`₹${kpi.totalRevenue.toLocaleString()}`} sub="↑ 12% vs last month" color="text-violet-600" bg="bg-violet-50" />
        <KpiCard icon={Navigation} label="Distance Covered" value={`${kpi.distanceCovered.toLocaleString()} km`} sub="This month" color="text-orange-600" bg="bg-orange-50" />
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between p-5 border-b border-slate-100">
            <h3 className="font-semibold text-slate-800">Active Trucks</h3>
            <button className="text-blue-600 text-sm font-medium flex items-center gap-1 hover:underline"><ArrowUpRight size={14} /></button>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-slate-400 text-xs uppercase">
                {["Truck ID", "Driver", "Type", "Status", "Location"].map(h => <th key={h} className="px-5 py-3 text-left font-medium">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {trucks.map((t, i) => (
                <motion.tr key={t.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                  className="border-t border-slate-50 hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-3 font-mono text-blue-600 font-medium">{t.id}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <div className={`w-7 h-7 rounded-full ${t.color} flex items-center justify-center text-white text-xs font-bold`}>{t.avatar}</div>
                      <span className="text-slate-700">{t.driver}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-slate-600">{t.type}</td>
                  <td className="px-5 py-3"><span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColor[t.status]}`}>{t.status}</span></td>
                  <td className="px-5 py-3 text-slate-600">{t.location}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between p-5 border-b border-slate-100">
            <h3 className="font-semibold text-slate-800">Active Loads</h3>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-slate-400 text-xs uppercase">
                {["Load ID", "Route", "Weight", "Priority", "Status"].map(h => <th key={h} className="px-5 py-3 text-left font-medium">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {loads.map((l, i) => (
                <motion.tr key={l.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                  className="border-t border-slate-50 hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-3 font-mono text-blue-600 font-medium">{l.id}</td>
                  <td className="px-5 py-3 text-slate-700 text-xs">{l.pickup} → {l.drop}</td>
                  <td className="px-5 py-3 text-slate-600">{l.weight}</td>
                  <td className="px-5 py-3"><span className={`px-2.5 py-1 rounded-full text-xs font-medium ${priorityColor[l.priority]}`}>{l.priority}</span></td>
                  <td className="px-5 py-3"><span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColor[l.status]}`}>{l.status}</span></td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
          <h3 className="font-semibold text-slate-800 mb-4">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v / 1000}k`} />
              <Tooltip formatter={v => [`₹${v.toLocaleString()}`, "Revenue"]} contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }} />
              <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={3} dot={{ fill: "#3b82f6", r: 5 }} activeDot={{ r: 7 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
          <h3 className="font-semibold text-slate-800 mb-4">Load Distribution</h3>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={loadDistribution} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={4} dataKey="value">
                {loadDistribution.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {loadDistribution.map(d => (
              <div key={d.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ background: d.color }} />
                  <span className="text-slate-600">{d.name}</span>
                </div>
                <span className="font-semibold text-slate-800">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
        <h3 className="font-semibold text-slate-800 mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {activities.map((a, i) => (
            <motion.div key={a.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors">
              <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-lg">{a.icon}</div>
              <p className="flex-1 text-sm text-slate-700 font-medium">{a.action}</p>
              <span className="text-xs text-slate-400">{a.time}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
