import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Download, CreditCard, Loader, CheckCircle } from "lucide-react";
import { api } from "../api";

const statusColor = {
  "Paid": "bg-green-100 text-green-700",
  "Pending": "bg-yellow-100 text-yellow-700",
  "Overdue": "bg-red-100 text-red-700",
};

export default function Billing() {
  const [invoices, setInvoices] = useState([]);
  const [paying, setPaying] = useState(null);

  const load = () => api.getInvoices().then(setInvoices).catch(() => {});
  useEffect(() => { load(); }, []);

  const total = invoices.reduce((s, i) => s + i.cost, 0);
  const paid = invoices.filter(i => i.status === "Paid").reduce((s, i) => s + i.cost, 0);

  const handlePay = async (id) => {
    setPaying(id);
    try { await api.payInvoice(id); load(); }
    catch (e) { alert(e.message); }
    finally { setPaying(null); }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">Billing & Invoices</h3>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Billed", value: `₹${total.toLocaleString()}`, color: "text-slate-800", bg: "bg-white" },
          { label: "Amount Received", value: `₹${paid.toLocaleString()}`, color: "text-green-600", bg: "bg-green-50" },
          { label: "Outstanding", value: `₹${(total - paid).toLocaleString()}`, color: "text-red-600", bg: "bg-red-50" },
        ].map(c => (
          <motion.div key={c.label} whileHover={{ y: -3 }} className={`${c.bg} rounded-2xl border border-slate-100 p-5 shadow-sm`}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
                <CreditCard size={18} className="text-slate-500" />
              </div>
              <div>
                <p className="text-slate-500 text-sm">{c.label}</p>
                <p className={`text-2xl font-bold ${c.color}`}>{c.value}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {invoices.map((inv, i) => (
          <motion.div key={inv.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            whileHover={{ y: -3, boxShadow: "0 12px 30px rgba(0,0,0,0.08)" }}
            className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="font-bold text-slate-800 text-lg">{inv.id}</p>
                <p className="text-slate-400 text-sm">{inv.date}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColor[inv.status]}`}>{inv.status}</span>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {[
                { label: "Truck", val: inv.truck },
                { label: "Load", val: inv.load },
                { label: "Distance", val: inv.distance },
                { label: "Amount", val: `₹${inv.cost.toLocaleString()}` },
              ].map(({ label, val }) => (
                <div key={label} className="bg-slate-50 rounded-xl p-3">
                  <p className="text-xs text-slate-400">{label}</p>
                  <p className="font-semibold text-slate-700 text-sm">{val}</p>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <motion.button whileTap={{ scale: 0.97 }} onClick={() => api.downloadInvoice(inv.id)}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 border border-slate-200 rounded-xl text-slate-600 text-sm font-medium hover:bg-slate-50 transition-colors">
                <Download size={15} /> Download
              </motion.button>
              {inv.status !== "Paid" && (
                <motion.button whileTap={{ scale: 0.97 }} onClick={() => handlePay(inv.id)} disabled={paying === inv.id}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-green-600 text-white rounded-xl text-sm font-medium hover:bg-green-700 transition-colors disabled:opacity-60">
                  {paying === inv.id ? <Loader size={14} className="animate-spin" /> : <CheckCircle size={14} />}
                  Mark Paid
                </motion.button>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
