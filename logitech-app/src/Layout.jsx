import { Outlet } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import { useLocation } from "react-router-dom";

const titles = {
  "/dashboard": "Dashboard",
  "/trucks": "Trucks",
  "/loads": "Loads",
  "/matching": "Load Matching",
  "/bookings": "Bookings",
  "/billing": "Billing",
  "/map": "Map View",
  "/analytics": "Analytics",
  "/settings": "Settings",
};

export default function Layout() {
  const { pathname } = useLocation();
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        <Topbar title={titles[pathname] || "LogiTech"} />
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
