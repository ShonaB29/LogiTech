import { motion } from "framer-motion";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import { revenueData, loadDistribution } from "../data";

const weeklyLoads = [
  { day: "Mon", loads: 4 }, { day: "Tue", loads: 7 }, { day: "Wed", loads: 5 },
  { day: "Thu", loads: 9 }, { day: "Fri", loads: 6 }, { day: "Sat", loads: 3 }, { day: "Sun", loads: 2 },
];

const performanceData = [
  { month: "Jan", onTime: 88, delayed: 12 }, { month: "Feb", onTime: 92, delayed: 8 },
  { month: "Mar", onTime: 85, delayed: 15 }, { month: "Apr", onTime: 94, delayed: 6 },
  { month: "May", onTime: 90, delayed: 10 }, { month: "Jun", onTime: 96, delayed: 4 },
];

export default function Analytics() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">Analytics Overview</h3>

      {/* KPI Row */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Avg Match Score", value: "89%", change: "+4%", positive: true },
          { label: "Fuel Efficiency", value: "14.2 km/L", change: "+2%", positive: true },
          { label: "Empty Miles", value: "8%", change: "-3%", positive: true },
          { label: "Avg Delivery Time", value: "18.4 hrs", change: "-1.2 hrs", positive: true },
        ].map((k, i) => (
          <motion.div key={k.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            whileHover={{ y: -3 }} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <p className="text-slate-500 text-sm">{k.label}</p>
            <p className="text-2xl font-bold text-slate-800 mt-1">{k.value}</p>
            <p className={`text-xs font-medium mt-1 ${k.positive ? "text-green-500" : "text-red-500"}`}>{k.change} vs last month</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Revenue Area Chart */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <h4 className="font-semibold text-slate-800 mb-4">Monthly Revenue</h4>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v/1000}k`} />
              <Tooltip formatter={v => [`₹${v.toLocaleString()}`, "Revenue"]} contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }} />
              <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={3} fill="url(#revGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Weekly Loads Bar */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <h4 className="font-semibold text-slate-800 mb-4">Weekly Load Volume</h4>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weeklyLoads} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }} />
              <Bar dataKey="loads" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* On-Time Performance */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <h4 className="font-semibold text-slate-800 mb-4">On-Time vs Delayed Deliveries</h4>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={performanceData} barSize={20}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }} />
              <Bar dataKey="onTime" fill="#10b981" radius={[4, 4, 0, 0]} name="On Time" />
              <Bar dataKey="delayed" fill="#f87171" radius={[4, 4, 0, 0]} name="Delayed" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Load Distribution */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <h4 className="font-semibold text-slate-800 mb-4">Load Status Breakdown</h4>
          <div className="space-y-4 mt-6">
            {loadDistribution.map(d => (
              <div key={d.name}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-slate-600 font-medium">{d.name}</span>
                  <span className="font-bold text-slate-800">{d.value}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-3">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${d.value}%` }} transition={{ duration: 1 }}
                    className="h-3 rounded-full" style={{ background: d.color }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-blue-50 rounded-xl">
            <p className="text-sm text-blue-700 font-medium">AI Insight</p>
            <p className="text-xs text-blue-600 mt-1">40% of loads are currently in transit — peak operational efficiency this week.</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
