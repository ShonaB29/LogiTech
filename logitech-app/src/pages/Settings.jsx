import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Save, Loader, CheckCircle } from "lucide-react";
import { api } from "../api";

export default function Settings() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", language: "English", timezone: "IST (UTC+5:30)", currency: "INR (₹)" });
  const [passwords, setPasswords] = useState({ current: "", next: "", confirm: "" });
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");
  const [toggles, setToggles] = useState({ loadAlerts: true, tripNotifs: true, invoiceReminders: false, aiSuggestions: true });

  useEffect(() => { api.getSettings().then(setForm).catch(() => {}); }, []);

  const handleSave = async () => {
    setSaving(true); setSuccess("");
    try {
      await api.saveSettings(form);
      setSuccess("Settings saved successfully!");
      setTimeout(() => setSuccess(""), 3000);
    } catch (e) { alert(e.message); }
    finally { setSaving(false); }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">Settings</h3>
      {success && <p className="text-sm text-green-600 bg-green-50 px-4 py-3 rounded-xl flex items-center gap-2"><CheckCircle size={14} />{success}</p>}

      <div className="grid grid-cols-2 gap-6">
        {/* Profile */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <h4 className="font-semibold text-slate-800 mb-5">Profile Settings</h4>
          <div className="space-y-4">
            {[
              { key: "name", label: "Full Name", type: "text" },
              { key: "email", label: "Email", type: "email" },
              { key: "phone", label: "Phone", type: "text" },
              { key: "company", label: "Company", type: "text" },
            ].map(({ key, label, type }) => (
              <div key={key}>
                <label className="text-sm font-medium text-slate-600 block mb-1.5">{label}</label>
                <input type={type} value={form[key] || ""} onChange={e => setForm({ ...form, [key]: e.target.value })}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-slate-700 outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <h4 className="font-semibold text-slate-800 mb-5">Notification Preferences</h4>
          <div className="space-y-4">
            {[
              { key: "loadAlerts", label: "Load Assignment Alerts" },
              { key: "tripNotifs", label: "Trip Start/End Notifications" },
              { key: "invoiceReminders", label: "Invoice Reminders" },
              { key: "aiSuggestions", label: "AI Match Suggestions" },
            ].map(({ key, label }) => (
              <div key={key} className="flex items-center justify-between">
                <span className="text-sm text-slate-700">{label}</span>
                <div onClick={() => setToggles(p => ({ ...p, [key]: !p[key] }))}
                  className={`w-11 h-6 rounded-full cursor-pointer transition-colors ${toggles[key] ? "bg-blue-600" : "bg-slate-200"} relative`}>
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${toggles[key] ? "left-6" : "left-1"}`} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Security */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <h4 className="font-semibold text-slate-800 mb-5">Security</h4>
          <div className="space-y-4">
            {[
              { key: "current", label: "Current Password" },
              { key: "next", label: "New Password" },
              { key: "confirm", label: "Confirm Password" },
            ].map(({ key, label }) => (
              <div key={key}>
                <label className="text-sm font-medium text-slate-600 block mb-1.5">{label}</label>
                <input type="password" value={passwords[key]} onChange={e => setPasswords(p => ({ ...p, [key]: e.target.value }))}
                  placeholder="••••••••"
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-slate-700 outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
            ))}
            <button className="w-full py-2.5 bg-slate-800 text-white text-sm font-medium rounded-xl hover:bg-slate-700 transition-colors">
              Update Password
            </button>
          </div>
        </div>

        {/* Preferences */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <h4 className="font-semibold text-slate-800 mb-5">Preferences</h4>
          <div className="space-y-4">
            {[
              { key: "language", label: "Language", options: ["English", "Hindi", "Tamil"] },
              { key: "timezone", label: "Timezone", options: ["IST (UTC+5:30)", "UTC", "EST"] },
              { key: "currency", label: "Currency", options: ["INR (₹)", "USD ($)", "EUR (€)"] },
            ].map(({ key, label, options }) => (
              <div key={key}>
                <label className="text-sm font-medium text-slate-600 block mb-1.5">{label}</label>
                <select value={form[key] || ""} onChange={e => setForm({ ...form, [key]: e.target.value })}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-slate-700 outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                  {options.map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
            ))}
          </div>
        </div>
      </div>

      <motion.button whileTap={{ scale: 0.98 }} onClick={handleSave} disabled={saving}
        className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/30 transition-all disabled:opacity-70">
        {saving ? <><Loader size={16} className="animate-spin" /> Saving...</> : <><Save size={16} /> Save All Changes</>}
      </motion.button>
    </motion.div>
  );
}
