const BACKEND = "http://localhost:5000/api";
const colorPool = ["bg-blue-500","bg-green-500","bg-purple-500","bg-orange-500","bg-red-500","bg-teal-500","bg-pink-500","bg-indigo-500"];

// ─── Default data ─────────────────────────────────────────────────────────────
const DEFAULTS = {
  trucks: [
    { id:"TRK-001", driver:"Rajesh Kumar",  type:"Heavy",  capacity:"20 Ton", status:"On Trip",   location:"Mumbai",    avatar:"RK", color:"bg-blue-500" },
    { id:"TRK-002", driver:"Suresh Patel",  type:"Medium", capacity:"10 Ton", status:"Available", location:"Delhi",     avatar:"SP", color:"bg-green-500" },
    { id:"TRK-003", driver:"Amit Singh",    type:"Light",  capacity:"5 Ton",  status:"Available", location:"Pune",      avatar:"AS", color:"bg-purple-500" },
    { id:"TRK-004", driver:"Vikram Rao",    type:"Heavy",  capacity:"25 Ton", status:"Assigned",  location:"Chennai",   avatar:"VR", color:"bg-orange-500" },
    { id:"TRK-005", driver:"Deepak Sharma", type:"Medium", capacity:"12 Ton", status:"On Trip",   location:"Bangalore", avatar:"DS", color:"bg-red-500" },
    { id:"TRK-006", driver:"Manoj Verma",   type:"Light",  capacity:"3 Ton",  status:"Available", location:"Hyderabad", avatar:"MV", color:"bg-teal-500" },
  ],
  loads: [
    { id:"LD-001", pickup:"Mumbai",    drop:"Delhi",     weight:"18 Ton", priority:"High",   status:"Assigned",   deadline:"2025-07-10" },
    { id:"LD-002", pickup:"Pune",      drop:"Chennai",   weight:"8 Ton",  priority:"Medium", status:"Pending",    deadline:"2025-07-12" },
    { id:"LD-003", pickup:"Delhi",     drop:"Bangalore", weight:"22 Ton", priority:"High",   status:"In Transit", deadline:"2025-07-09" },
    { id:"LD-004", pickup:"Chennai",   drop:"Hyderabad", weight:"5 Ton",  priority:"Low",    status:"Pending",    deadline:"2025-07-15" },
    { id:"LD-005", pickup:"Bangalore", drop:"Mumbai",    weight:"15 Ton", priority:"Medium", status:"Assigned",   deadline:"2025-07-11" },
    { id:"LD-006", pickup:"Hyderabad", drop:"Pune",      weight:"10 Ton", priority:"High",   status:"In Transit", deadline:"2025-07-08" },
  ],
  bookings: [
    { id:"BK-001", load:"LD-001", truck:"TRK-001", driver:"Rajesh Kumar",  from:"Mumbai",    to:"Delhi",     date:"2025-07-08", status:"Confirmed" },
    { id:"BK-002", load:"LD-003", truck:"TRK-005", driver:"Deepak Sharma", from:"Delhi",     to:"Bangalore", date:"2025-07-09", status:"In Progress" },
    { id:"BK-003", load:"LD-005", truck:"TRK-004", driver:"Vikram Rao",    from:"Bangalore", to:"Mumbai",    date:"2025-07-11", status:"Confirmed" },
    { id:"BK-004", load:"LD-006", truck:"TRK-001", driver:"Rajesh Kumar",  from:"Hyderabad", to:"Pune",      date:"2025-07-08", status:"In Progress" },
  ],
  invoices: [
    { id:"INV-041", truck:"TRK-001", load:"LD-001", distance:"1400 km", cost:18500, status:"Paid",    date:"2025-07-01" },
    { id:"INV-042", truck:"TRK-005", load:"LD-003", distance:"980 km",  cost:12500, status:"Pending", date:"2025-07-03" },
    { id:"INV-043", truck:"TRK-003", load:"LD-002", distance:"620 km",  cost:7800,  status:"Paid",    date:"2025-07-05" },
    { id:"INV-044", truck:"TRK-004", load:"LD-005", distance:"1100 km", cost:14200, status:"Overdue", date:"2025-06-28" },
  ],
  activities: [
    { id:1, action:"Load LD-003 assigned to TRK-001",       time:"2 min ago",  icon:"📦" },
    { id:2, action:"TRK-005 started trip to Mumbai",        time:"15 min ago", icon:"🚛" },
    { id:3, action:"Invoice INV-042 generated for ₹12,500", time:"1 hr ago",   icon:"💰" },
    { id:4, action:"New load LD-006 added by Shipper",      time:"2 hrs ago",  icon:"📋" },
    { id:5, action:"TRK-002 completed delivery in Delhi",   time:"3 hrs ago",  icon:"✅" },
  ],
  settings: { name:"Admin User", email:"admin@logitech.in", phone:"+91 98765 43210", company:"LogiTech Pvt. Ltd.", language:"English", timezone:"IST (UTC+5:30)", currency:"INR (₹)" },
  counters: { truck:8, load:7, invoice:45, booking:5, activity:6 },
};

// ─── localStorage helpers ─────────────────────────────────────────────────────
function get(key) {
  try {
    const v = localStorage.getItem("logi_" + key);
    if (v) return JSON.parse(v);
  } catch {}
  localStorage.setItem("logi_" + key, JSON.stringify(DEFAULTS[key]));
  return DEFAULTS[key];
}
function set(key, val) { localStorage.setItem("logi_" + key, JSON.stringify(val)); return val; }
function counter(key) { const c = get("counters"); const n = c[key]; c[key] = n+1; set("counters",c); return n; }
function addActivity(action, icon="📋") {
  const acts = get("activities");
  acts.unshift({ id: counter("activity"), action, time:"Just now", icon });
  if (acts.length > 20) acts.pop();
  set("activities", acts);
}
function pad(n) { return String(n).padStart(3,"0"); }
function today() { return new Date().toISOString().split("T")[0]; }
const ok   = (d) => Promise.resolve(d);
const fail = (m) => Promise.reject(new Error(m));

// ─── Backend HTTP call ────────────────────────────────────────────────────────
async function backendPost(path, body) {
  const res  = await fetch(BACKEND + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
}

// ─── API ──────────────────────────────────────────────────────────────────────
export const api = {

  // AUTH — always hits backend
  async login({ email, password }) {
    try {
      return await backendPost("/login", { email: email.trim(), password });
    } catch (e) {
      throw new Error(e.message || "Invalid email or password.");
    }
  },

  async register({ name, email, password, role }) {
    if (!name || !email || !password || !role) throw new Error("All fields are required.");
    try {
      return await backendPost("/register", { name, email: email.trim(), password, role });
    } catch (e) {
      throw new Error(e.message || "Registration failed.");
    }
  },

  // DASHBOARD
  getDashboard() {
    const trucks   = get("trucks");
    const loads    = get("loads");
    const invoices = get("invoices");
    return ok({
      totalTrucks:     trucks.length,
      activeLoads:     loads.filter(l => ["Assigned","In Transit"].includes(l.status)).length,
      totalRevenue:    invoices.filter(i => i.status==="Paid").reduce((s,i) => s+i.cost, 0),
      distanceCovered: invoices.reduce((s,i) => s+parseInt(i.distance), 0),
    });
  },

  getActivities() { return ok(get("activities")); },

  // TRUCKS
  getTrucks() { return ok(get("trucks")); },

  addTruck({ driver, type, capacity, location }) {
    if (!driver||!type||!capacity||!location) return fail("All fields are required.");
    const trucks = get("trucks");
    const t = {
      id: `TRK-${pad(counter("truck"))}`, driver, type,
      capacity: capacity.toString().includes("Ton") ? capacity : `${capacity} Ton`,
      status:"Available", location,
      avatar: driver.split(" ").map(n=>n[0]).join("").toUpperCase().slice(0,2),
      color: colorPool[Math.floor(Math.random()*colorPool.length)],
    };
    trucks.push(t); set("trucks", trucks);
    addActivity(`New truck ${t.id} registered by ${driver}`, "🚛");
    return ok(t);
  },

  updateTruckStatus(id, status) {
    const trucks = get("trucks");
    const t = trucks.find(t=>t.id===id);
    if (!t) return fail("Truck not found.");
    t.status = status; set("trucks", trucks); return ok(t);
  },

  deleteTruck(id) {
    const trucks = get("trucks");
    const idx = trucks.findIndex(t=>t.id===id);
    if (idx===-1) return fail("Truck not found.");
    const [r] = trucks.splice(idx,1); set("trucks", trucks);
    addActivity(`Truck ${r.id} removed from fleet`, "🗑️");
    return ok({ success:true });
  },

  // LOADS
  getLoads() { return ok(get("loads")); },

  addLoad({ pickup, drop, weight, deadline, priority }) {
    if (!pickup||!drop||!weight||!deadline||!priority) return fail("All fields are required.");
    const loads = get("loads");
    const l = {
      id: `LD-${pad(counter("load"))}`, pickup, drop,
      weight: weight.toString().includes("Ton") ? weight : `${weight} Ton`,
      priority, status:"Pending", deadline,
    };
    loads.push(l); set("loads", loads);
    addActivity(`New load ${l.id} added (${pickup} → ${drop})`, "📦");
    return ok(l);
  },

  updateLoadStatus(id, status) {
    const loads = get("loads");
    const l = loads.find(l=>l.id===id);
    if (!l) return fail("Load not found.");
    l.status = status; set("loads", loads); return ok(l);
  },

  deleteLoad(id) {
    const loads = get("loads");
    const idx = loads.findIndex(l=>l.id===id);
    if (idx===-1) return fail("Load not found.");
    loads.splice(idx,1); set("loads", loads); return ok({ success:true });
  },

  // MATCHING
  matchLoad(loadId) {
    const loads  = get("loads");
    const trucks = get("trucks");
    const load   = loads.find(l=>l.id===loadId);
    if (!load) return fail("Load not found.");
    const loadWeight = parseFloat(load.weight);
    const available  = trucks.filter(t=>t.status==="Available");
    if (available.length===0) return ok({ load, trucks:[] });
    const scored = available.map(t => {
      const cap = parseFloat(t.capacity);
      const capacityScore = cap>=loadWeight ? Math.min(100,100-(cap-loadWeight)*2) : 30;
      const locationBonus = t.location===load.pickup ? 20 : 0;
      const score   = Math.min(99, Math.round(capacityScore*0.7+locationBonus+Math.random()*10));
      const distKm  = Math.round(30+Math.random()*100);
      return { ...t, distance:`${distKm} km`, eta:`${(distKm/40).toFixed(1)} hrs`, score, cost:Math.round(distKm*85+loadWeight*200), badge:null };
    }).sort((a,b)=>b.score-a.score);
    if (scored.length>0) scored[0].badge="best";
    return ok({ load, trucks:scored });
  },

  assignTruck(loadId, truckId) {
    const loads=get("loads"), trucks=get("trucks"), bookings=get("bookings"), invoices=get("invoices");
    const load=loads.find(l=>l.id===loadId), truck=trucks.find(t=>t.id===truckId);
    if (!load||!truck) return fail("Load or Truck not found.");
    if (truck.status!=="Available") return fail("Truck is not available.");
    load.status="Assigned"; truck.status="Assigned";
    set("loads",loads); set("trucks",trucks);
    const bk={ id:`BK-${pad(counter("booking"))}`, load:loadId, truck:truckId, driver:truck.driver, from:load.pickup, to:load.drop, date:today(), status:"Confirmed" };
    bookings.push(bk); set("bookings",bookings);
    const distKm=Math.round(400+Math.random()*1000);
    const inv={ id:`INV-${pad(counter("invoice"))}`, truck:truckId, load:loadId, distance:`${distKm} km`, cost:Math.round(distKm*85+parseFloat(load.weight)*200), status:"Pending", date:today() };
    invoices.push(inv); set("invoices",invoices);
    addActivity(`Load ${loadId} assigned to ${truckId} (${truck.driver})`, "📦");
    return ok({ booking:bk, invoice:inv });
  },

  // BOOKINGS
  getBookings() { return ok(get("bookings")); },

  updateBookingStatus(id, status) {
    const bookings=get("bookings"), trucks=get("trucks"), loads=get("loads");
    const bk=bookings.find(b=>b.id===id);
    if (!bk) return fail("Booking not found.");
    bk.status=status;
    if (status==="In Progress") {
      const t=trucks.find(t=>t.id===bk.truck);
      if (t) { t.status="On Trip"; set("trucks",trucks); addActivity(`${bk.truck} started trip to ${bk.to}`,"🚛"); }
    }
    if (status==="Completed") {
      const t=trucks.find(t=>t.id===bk.truck);
      if (t) { t.status="Available"; set("trucks",trucks); addActivity(`${bk.truck} completed delivery in ${bk.to}`,"✅"); }
      const l=loads.find(l=>l.id===bk.load);
      if (l) { l.status="Delivered"; set("loads",loads); }
    }
    if (status==="Cancelled") {
      const t=trucks.find(t=>t.id===bk.truck);
      if (t&&t.status==="Assigned") { t.status="Available"; set("trucks",trucks); }
      const l=loads.find(l=>l.id===bk.load);
      if (l) { l.status="Pending"; set("loads",loads); }
    }
    set("bookings",bookings); return ok(bk);
  },

  // INVOICES
  getInvoices() { return ok(get("invoices")); },

  payInvoice(id) {
    const invoices=get("invoices");
    const inv=invoices.find(i=>i.id===id);
    if (!inv) return fail("Invoice not found.");
    inv.status="Paid"; set("invoices",invoices);
    addActivity(`Invoice ${inv.id} marked as paid (₹${inv.cost.toLocaleString()})`,"💰");
    return ok(inv);
  },

  downloadInvoice(id) {
    const inv=get("invoices").find(i=>i.id===id); if (!inv) return;
    const truck=get("trucks").find(t=>t.id===inv.truck);
    const load=get("loads").find(l=>l.id===inv.load);
    const content=[
      "========================================",
      "         LOGITECH - INVOICE",
      "========================================",
      `Invoice ID  : ${inv.id}`,`Date        : ${inv.date}`,`Status      : ${inv.status}`,
      "----------------------------------------",
      `Truck       : ${inv.truck} (${truck?.driver||"N/A"})`,
      `Load        : ${inv.load}`,
      `Route       : ${load?.pickup||"N/A"} -> ${load?.drop||"N/A"}`,
      `Distance    : ${inv.distance}`,`Weight      : ${load?.weight||"N/A"}`,
      "----------------------------------------",
      `TOTAL AMOUNT: Rs.${inv.cost.toLocaleString()}`,
      "========================================",
      "Thank you for using LogiTech!",
      "Smart Logistics, Zero Empty Miles.",
      "========================================",
    ].join("\n");
    const a=document.createElement("a");
    a.href=URL.createObjectURL(new Blob([content],{type:"text/plain"}));
    a.download=`${inv.id}.txt`; a.click();
  },

  // SETTINGS
  getSettings()      { return ok(get("settings")); },
  saveSettings(body) { return ok(set("settings",{...get("settings"),...body})); },
};
