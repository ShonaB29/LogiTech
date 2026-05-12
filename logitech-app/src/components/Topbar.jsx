import { Search, Bell, ChevronDown, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Topbar({ title }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("logitech_user") || '{"name":"Admin","role":"Admin"}');
  const initials = user.name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();

  const handleLogout = () => {
    localStorage.removeItem("logitech_user");
    navigate("/login");
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-40">
      <h2 className="text-lg font-semibold text-slate-800">{title}</h2>
      <div className="flex items-center gap-4">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input className="pl-9 pr-4 py-2 bg-slate-100 rounded-xl text-sm text-slate-600 outline-none focus:ring-2 focus:ring-blue-500 w-56" placeholder="Search..." />
        </div>
        <button className="relative p-2 rounded-xl hover:bg-slate-100 transition-colors">
          <Bell size={18} className="text-slate-600" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-slate-100 transition-colors">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-xs font-bold">{initials}</div>
          <div className="text-sm">
            <p className="font-medium text-slate-800 leading-none">{user.name}</p>
            <p className="text-slate-400 text-xs mt-0.5">{user.role}</p>
          </div>
          <ChevronDown size={14} className="text-slate-400" />
        </div>
        <button onClick={handleLogout} className="p-2 rounded-xl hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors" title="Logout">
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
}
