const fs = require('fs');
let code = fs.readFileSync('src/pages/StaffDashboard.tsx', 'utf8');

code = code.replace(
  "const nameParts = (order.full_name || 'Guest User').split(' ');\n                const initials = nameParts.length > 1\n                  ? nameParts[0][0].toUpperCase() + nameParts[nameParts.length - 1][0].toUpperCase()\n                  : nameParts[0].substring(0, 2).toUpperCase();",
  "const safeName = (order.full_name || 'Guest User').trim() || 'Guest';\n                const nameParts = safeName.split(/\s+/);\n                const initials = nameParts.length > 1\n                  ? (nameParts[0][0] + nameParts[nameParts.length - 1][0]).toUpperCase()\n                  : nameParts[0].substring(0, 2).toUpperCase();"
);

fs.writeFileSync('src/pages/StaffDashboard.tsx', code);
