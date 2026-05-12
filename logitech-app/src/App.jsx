import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./Layout";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Trucks from "./pages/Trucks";
import Loads from "./pages/Loads";
import LoadMatching from "./pages/LoadMatching";
import Bookings from "./pages/Bookings";
import Billing from "./pages/Billing";
import MapView from "./pages/MapView";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/trucks" element={<Trucks />} />
          <Route path="/loads" element={<Loads />} />
          <Route path="/matching" element={<LoadMatching />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/billing" element={<Billing />} />
          <Route path="/map" element={<MapView />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
