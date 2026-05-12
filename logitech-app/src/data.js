export const trucks = [
  { id: "TRK-001", driver: "Rajesh Kumar", type: "Heavy", capacity: "20 Ton", status: "On Trip", location: "Mumbai", avatar: "RK", color: "bg-blue-500" },
  { id: "TRK-002", driver: "Suresh Patel", type: "Medium", capacity: "10 Ton", status: "Available", location: "Delhi", avatar: "SP", color: "bg-green-500" },
  { id: "TRK-003", driver: "Amit Singh", type: "Light", capacity: "5 Ton", status: "Available", location: "Pune", avatar: "AS", color: "bg-purple-500" },
  { id: "TRK-004", driver: "Vikram Rao", type: "Heavy", capacity: "25 Ton", status: "Assigned", location: "Chennai", avatar: "VR", color: "bg-orange-500" },
  { id: "TRK-005", driver: "Deepak Sharma", type: "Medium", capacity: "12 Ton", status: "On Trip", location: "Bangalore", avatar: "DS", color: "bg-red-500" },
  { id: "TRK-006", driver: "Manoj Verma", type: "Light", capacity: "3 Ton", status: "Available", location: "Hyderabad", avatar: "MV", color: "bg-teal-500" },
];

export const loads = [
  { id: "LD-001", pickup: "Mumbai", drop: "Delhi", weight: "18 Ton", priority: "High", status: "Assigned", deadline: "2025-07-10" },
  { id: "LD-002", pickup: "Pune", drop: "Chennai", weight: "8 Ton", priority: "Medium", status: "Pending", deadline: "2025-07-12" },
  { id: "LD-003", pickup: "Delhi", drop: "Bangalore", weight: "22 Ton", priority: "High", status: "In Transit", deadline: "2025-07-09" },
  { id: "LD-004", pickup: "Chennai", drop: "Hyderabad", weight: "5 Ton", priority: "Low", status: "Pending", deadline: "2025-07-15" },
  { id: "LD-005", pickup: "Bangalore", drop: "Mumbai", weight: "15 Ton", priority: "Medium", status: "Assigned", deadline: "2025-07-11" },
  { id: "LD-006", pickup: "Hyderabad", drop: "Pune", weight: "10 Ton", priority: "High", status: "In Transit", deadline: "2025-07-08" },
];

export const matchingTrucks = [
  { id: "TRK-002", driver: "Suresh Patel", type: "Medium", capacity: "10 Ton", distance: "45 km", eta: "2.5 hrs", score: 97, cost: 8500, location: "Delhi", badge: "best" },
  { id: "TRK-006", driver: "Manoj Verma", type: "Light", capacity: "3 Ton", distance: "62 km", eta: "3.2 hrs", score: 84, cost: 6200, location: "Hyderabad", badge: null },
  { id: "TRK-003", driver: "Amit Singh", type: "Light", capacity: "5 Ton", distance: "78 km", eta: "4.0 hrs", score: 76, cost: 7100, location: "Pune", badge: null },
  { id: "TRK-004", driver: "Vikram Rao", type: "Heavy", capacity: "25 Ton", distance: "95 km", eta: "5.1 hrs", score: 61, cost: 12000, location: "Chennai", badge: null },
];

export const revenueData = [
  { month: "Jan", revenue: 32000 },
  { month: "Feb", revenue: 38000 },
  { month: "Mar", revenue: 29000 },
  { month: "Apr", revenue: 42000 },
  { month: "May", revenue: 39000 },
  { month: "Jun", revenue: 45000 },
];

export const loadDistribution = [
  { name: "Assigned", value: 35, color: "#3b82f6" },
  { name: "In Transit", value: 40, color: "#10b981" },
  { name: "Pending", value: 25, color: "#f59e0b" },
];

export const activities = [
  { id: 1, action: "Load LD-003 assigned to TRK-001", time: "2 min ago", icon: "📦" },
  { id: 2, action: "TRK-005 started trip to Mumbai", time: "15 min ago", icon: "🚛" },
  { id: 3, action: "Invoice INV-042 generated for ₹12,500", time: "1 hr ago", icon: "💰" },
  { id: 4, action: "New load LD-006 added by Shipper", time: "2 hrs ago", icon: "📋" },
  { id: 5, action: "TRK-002 completed delivery in Delhi", time: "3 hrs ago", icon: "✅" },
];

export const invoices = [
  { id: "INV-041", truck: "TRK-001", load: "LD-001", distance: "1400 km", cost: 18500, status: "Paid", date: "2025-07-01" },
  { id: "INV-042", truck: "TRK-005", load: "LD-003", distance: "980 km", cost: 12500, status: "Pending", date: "2025-07-03" },
  { id: "INV-043", truck: "TRK-003", load: "LD-002", distance: "620 km", cost: 7800, status: "Paid", date: "2025-07-05" },
  { id: "INV-044", truck: "TRK-004", load: "LD-005", distance: "1100 km", cost: 14200, status: "Overdue", date: "2025-06-28" },
];
