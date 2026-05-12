import express from "express";
import cors from "cors";
import { v4 as uuidv4 } from "uuid";

const app = express();
app.use(cors({ origin: ["http://localhost:5173", "http://127.0.0.1:5173"], credentials: true }));
app.use(express.json());

// ─── In-memory DB ────────────────────────────────────────────────────────────
let trucks = [
  { id: "TRK-001", driver: "Rajesh Kumar", type: "Heavy", capacity: "20 Ton", status: "On Trip", location: "Mumbai", avatar: "RK", color: "bg-blue-500" },
  { id: "TRK-002", driver: "Suresh Patel", type: "Medium", capacity: "10 Ton", status: "Available", location: "Delhi", avatar: "SP", color: "bg-green-500" },
  { id: "TRK-003", driver: "Amit Singh", type: "Light", capacity: "5 Ton", status: "Available", location: "Pune", avatar: "AS", color: "bg-purple-500" },
  { id: "TRK-004", driver: "Vikram Rao", type: "Heavy", capacity: "25 Ton", status: "Assigned", location: "Chennai", avatar: "VR", color: "bg-orange-500" },
  { id: "TRK-005", driver: "Deepak Sharma", type: "Medium", capacity: "12 Ton", status: "On Trip", location: "Bangalore", avatar: "DS", color: "bg-red-500" },
  { id: "TRK-006", driver: "Manoj Verma", type: "Light", capacity: "3 Ton", status: "Available", location: "Hyderabad", avatar: "MV", color: "bg-teal-500" },
];

let loads = [
  { id: "LD-001", pickup: "Mumbai", drop: "Delhi", weight: "18 Ton", priority: "High", status: "Assigned", deadline: "2025-07-10" },
  { id: "LD-002", pickup: "Pune", drop: "Chennai", weight: "8 Ton", priority: "Medium", status: "Pending", deadline: "2025-07-12" },
  { id: "LD-003", pickup: "Delhi", drop: "Bangalore", weight: "22 Ton", priority: "High", status: "In Transit", deadline: "2025-07-09" },
  { id: "LD-004", pickup: "Chennai", drop: "Hyderabad", weight: "5 Ton", priority: "Low", status: "Pending", deadline: "2025-07-15" },
  { id: "LD-005", pickup: "Bangalore", drop: "Mumbai", weight: "15 Ton", priority: "Medium", status: "Assigned", deadline: "2025-07-11" },
  { id: "LD-006", pickup: "Hyderabad", drop: "Pune", weight: "10 Ton", priority: "High", status: "In Transit", deadline: "2025-07-08" },
];

let bookings = [
  { id: "BK-001", load: "LD-001", truck: "TRK-001", driver: "Rajesh Kumar", from: "Mumbai", to: "Delhi", date: "2025-07-08", status: "Confirmed" },
  { id: "BK-002", load: "LD-003", truck: "TRK-005", driver: "Deepak Sharma", from: "Delhi", to: "Bangalore", date: "2025-07-09", status: "In Progress" },
  { id: "BK-003", load: "LD-005", truck: "TRK-004", driver: "Vikram Rao", from: "Bangalore", to: "Mumbai", date: "2025-07-11", status: "Confirmed" },
  { id: "BK-004", load: "LD-006", truck: "TRK-001", driver: "Rajesh Kumar", from: "Hyderabad", to: "Pune", date: "2025-07-08", status: "In Progress" },
];

let invoices = [
  { id: "INV-041", truck: "TRK-001", load: "LD-001", distance: "1400 km", cost: 18500, status: "Paid", date: "2025-07-01" },
  { id: "INV-042", truck: "TRK-005", load: "LD-003", distance: "980 km", cost: 12500, status: "Pending", date: "2025-07-03" },
  { id: "INV-043", truck: "TRK-003", load: "LD-002", distance: "620 km", cost: 7800, status: "Paid", date: "2025-07-05" },
  { id: "INV-044", truck: "TRK-004", load: "LD-005", distance: "1100 km", cost: 14200, status: "Overdue", date: "2025-06-28" },
];

let activities = [
  { id: 1, action: "Load LD-003 assigned to TRK-001", time: "2 min ago", icon: "📦" },
  { id: 2, action: "TRK-005 started trip to Mumbai", time: "15 min ago", icon: "🚛" },
  { id: 3, action: "Invoice INV-042 generated for ₹12,500", time: "1 hr ago", icon: "💰" },
  { id: 4, action: "New load LD-006 added by Shipper", time: "2 hrs ago", icon: "📋" },
  { id: 5, action: "TRK-002 completed delivery in Delhi", time: "3 hrs ago", icon: "✅" },
];

const users = [
  { email: "admin@logitech.in", password: "password123", role: "Admin", name: "Admin User" },
  { email: "driver@logitech.in", password: "driver123", role: "Driver", name: "Rajesh Kumar" },
  { email: "shipper@logitech.in", password: "shipper123", role: "Shipper", name: "Shipper Co." },
];

const colorPool = ["bg-blue-500","bg-green-500","bg-purple-500","bg-orange-500","bg-red-500","bg-teal-500","bg-pink-500","bg-indigo-500"];
let truckCounter = trucks.length + 1;
let loadCounter = loads.length + 1;
let invoiceCounter = invoices.length + 1;
let bookingCounter = bookings.length + 1;
let activityCounter = activities.length + 1;

function addActivity(action, icon = "📋") {
  activities.unshift({ id: activityCounter++, action, time: "Just now", icon });
  if (activities.length > 20) activities.pop();
}

// ─── AUTH ─────────────────────────────────────────────────────────────────────
app.post("/api/register", (req, res) => {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password || !role)
    return res.status(400).json({ error: "All fields required" });
  if (users.find(u => u.email === email))
    return res.status(409).json({ error: "Email already registered" });
  users.push({ name, email, password, role });
  res.status(201).json({ success: true });
});

app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ error: "Invalid email or password" });
  res.json({ success: true, user: { name: user.name, email: user.email, role: user.role } });
});

// ─── TRUCKS ───────────────────────────────────────────────────────────────────
app.get("/api/trucks", (_, res) => res.json(trucks));

app.post("/api/trucks", (req, res) => {
  const { driver, type, capacity, location } = req.body;
  if (!driver || !type || !capacity || !location)
    return res.status(400).json({ error: "All fields required" });
  const initials = driver.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
  const newTruck = {
    id: `TRK-${String(truckCounter++).padStart(3, "0")}`,
    driver, type,
    capacity: capacity.includes("Ton") ? capacity : `${capacity} Ton`,
    status: "Available", location,
    avatar: initials,
    color: colorPool[Math.floor(Math.random() * colorPool.length)],
  };
  trucks.push(newTruck);
  addActivity(`New truck ${newTruck.id} registered by ${driver}`, "🚛");
  res.status(201).json(newTruck);
});

app.patch("/api/trucks/:id/status", (req, res) => {
  const truck = trucks.find(t => t.id === req.params.id);
  if (!truck) return res.status(404).json({ error: "Truck not found" });
  truck.status = req.body.status;
  res.json(truck);
});

app.delete("/api/trucks/:id", (req, res) => {
  const idx = trucks.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Not found" });
  const [removed] = trucks.splice(idx, 1);
  addActivity(`Truck ${removed.id} removed from fleet`, "🗑️");
  res.json({ success: true });
});

// ─── LOADS ────────────────────────────────────────────────────────────────────
app.get("/api/loads", (_, res) => res.json(loads));

app.post("/api/loads", (req, res) => {
  const { pickup, drop, weight, deadline, priority } = req.body;
  if (!pickup || !drop || !weight || !deadline || !priority)
    return res.status(400).json({ error: "All fields required" });
  const newLoad = {
    id: `LD-${String(loadCounter++).padStart(3, "0")}`,
    pickup, drop,
    weight: weight.includes("Ton") ? weight : `${weight} Ton`,
    priority, status: "Pending", deadline,
  };
  loads.push(newLoad);
  addActivity(`New load ${newLoad.id} added (${pickup} → ${drop})`, "📦");
  res.status(201).json(newLoad);
});

app.patch("/api/loads/:id/status", (req, res) => {
  const load = loads.find(l => l.id === req.params.id);
  if (!load) return res.status(404).json({ error: "Not found" });
  load.status = req.body.status;
  res.json(load);
});

app.delete("/api/loads/:id", (req, res) => {
  const idx = loads.findIndex(l => l.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Not found" });
  loads.splice(idx, 1);
  res.json({ success: true });
});

// ─── MATCHING ─────────────────────────────────────────────────────────────────
app.get("/api/match/:loadId", (req, res) => {
  const load = loads.find(l => l.id === req.params.loadId);
  if (!load) return res.status(404).json({ error: "Load not found" });
  const loadWeight = parseFloat(load.weight);
  const available = trucks.filter(t => t.status === "Available");
  const scored = available.map(t => {
    const cap = parseFloat(t.capacity);
    const capacityScore = cap >= loadWeight ? Math.min(100, 100 - (cap - loadWeight) * 2) : 30;
    const locationBonus = t.location === load.pickup ? 20 : 0;
    const score = Math.min(99, Math.round(capacityScore * 0.7 + locationBonus + Math.random() * 10));
    const distKm = Math.round(30 + Math.random() * 100);
    return {
      ...t,
      distance: `${distKm} km`,
      eta: `${(distKm / 40).toFixed(1)} hrs`,
      score,
      cost: Math.round(distKm * 85 + loadWeight * 200),
      badge: null,
    };
  }).sort((a, b) => b.score - a.score);
  if (scored.length > 0) scored[0].badge = "best";
  res.json({ load, trucks: scored });
});

app.post("/api/assign", (req, res) => {
  const { loadId, truckId } = req.body;
  const load = loads.find(l => l.id === loadId);
  const truck = trucks.find(t => t.id === truckId);
  if (!load || !truck) return res.status(404).json({ error: "Load or Truck not found" });
  if (truck.status !== "Available") return res.status(400).json({ error: "Truck not available" });

  load.status = "Assigned";
  truck.status = "Assigned";

  const bk = {
    id: `BK-${String(bookingCounter++).padStart(3, "0")}`,
    load: loadId, truck: truckId, driver: truck.driver,
    from: load.pickup, to: load.drop,
    date: new Date().toISOString().split("T")[0],
    status: "Confirmed",
  };
  bookings.push(bk);

  const distKm = Math.round(400 + Math.random() * 1000);
  const inv = {
    id: `INV-${String(invoiceCounter++).padStart(3, "0")}`,
    truck: truckId, load: loadId,
    distance: `${distKm} km`,
    cost: Math.round(distKm * 85 + parseFloat(load.weight) * 200),
    status: "Pending",
    date: new Date().toISOString().split("T")[0],
  };
  invoices.push(inv);

  addActivity(`Load ${loadId} assigned to ${truckId} (${truck.driver})`, "📦");
  res.json({ booking: bk, invoice: inv });
});

// ─── BOOKINGS ─────────────────────────────────────────────────────────────────
app.get("/api/bookings", (_, res) => res.json(bookings));

app.patch("/api/bookings/:id/status", (req, res) => {
  const bk = bookings.find(b => b.id === req.params.id);
  if (!bk) return res.status(404).json({ error: "Not found" });
  bk.status = req.body.status;
  if (req.body.status === "In Progress") {
    const truck = trucks.find(t => t.id === bk.truck);
    if (truck) { truck.status = "On Trip"; addActivity(`${bk.truck} started trip to ${bk.to}`, "🚛"); }
  }
  if (req.body.status === "Completed") {
    const truck = trucks.find(t => t.id === bk.truck);
    if (truck) { truck.status = "Available"; addActivity(`${bk.truck} completed delivery in ${bk.to}`, "✅"); }
    const load = loads.find(l => l.id === bk.load);
    if (load) load.status = "Delivered";
    const inv = invoices.find(i => i.load === bk.load);
    if (inv) inv.status = "Pending";
  }
  res.json(bk);
});

// ─── INVOICES ─────────────────────────────────────────────────────────────────
app.get("/api/invoices", (_, res) => res.json(invoices));

app.patch("/api/invoices/:id/pay", (req, res) => {
  const inv = invoices.find(i => i.id === req.params.id);
  if (!inv) return res.status(404).json({ error: "Not found" });
  inv.status = "Paid";
  addActivity(`Invoice ${inv.id} marked as paid (₹${inv.cost.toLocaleString()})`, "💰");
  res.json(inv);
});

// Download invoice as plain text (simulated PDF content)
app.get("/api/invoices/:id/download", (req, res) => {
  const inv = invoices.find(i => i.id === req.params.id);
  if (!inv) return res.status(404).json({ error: "Not found" });
  const truck = trucks.find(t => t.id === inv.truck);
  const load = loads.find(l => l.id === inv.load);
  const content = `
========================================
        LOGITECH - INVOICE
========================================
Invoice ID  : ${inv.id}
Date        : ${inv.date}
Status      : ${inv.status}
----------------------------------------
Truck       : ${inv.truck} (${truck?.driver || "N/A"})
Load        : ${inv.load}
Route       : ${load?.pickup || "N/A"} → ${load?.drop || "N/A"}
Distance    : ${inv.distance}
Weight      : ${load?.weight || "N/A"}
----------------------------------------
TOTAL AMOUNT: ₹${inv.cost.toLocaleString()}
========================================
Thank you for using LogiTech!
Smart Logistics, Zero Empty Miles.
========================================
  `.trim();
  res.setHeader("Content-Type", "text/plain");
  res.setHeader("Content-Disposition", `attachment; filename="${inv.id}.txt"`);
  res.send(content);
});

// ─── ACTIVITIES & DASHBOARD ───────────────────────────────────────────────────
app.get("/api/activities", (_, res) => res.json(activities));

app.get("/api/dashboard", (_, res) => {
  const totalRevenue = invoices.filter(i => i.status === "Paid").reduce((s, i) => s + i.cost, 0);
  const distanceCovered = invoices.reduce((s, i) => s + parseInt(i.distance), 0);
  res.json({
    totalTrucks: trucks.length,
    activeLoads: loads.filter(l => ["Assigned", "In Transit"].includes(l.status)).length,
    totalRevenue,
    distanceCovered,
  });
});

// ─── SETTINGS ─────────────────────────────────────────────────────────────────
let settings = { name: "Admin User", email: "admin@logitech.in", phone: "+91 98765 43210", company: "LogiTech Pvt. Ltd.", language: "English", timezone: "IST (UTC+5:30)", currency: "INR (₹)" };

app.get("/api/settings", (_, res) => res.json(settings));
app.put("/api/settings", (req, res) => {
  settings = { ...settings, ...req.body };
  res.json(settings);
});

app.get("/", (_, res) => res.json({ message: "✅ LogiTech API running", status: "ok" }));

app.listen(5000, () => console.log("✅ LogiTech API running on http://localhost:5000"));
