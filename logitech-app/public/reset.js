// Run this in browser console to reset all data
Object.keys(localStorage).filter(k => k.startsWith('logi_')).forEach(k => localStorage.removeItem(k));
console.log('✅ LogiTech data reset. Refresh the page and login with admin@logitech.in / password123');
