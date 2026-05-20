const fs = require('fs');
let code = fs.readFileSync('src/pages/AdminPage.tsx', 'utf8');

code = code.replace(
  '<div className="form-group full-width"><label>Display Screen</label><input type="text" required placeholder=\'e.g. 15.6" QHD 165Hz\' value={pDisplay} onChange={e => setPDisplay(e.target.value)} /></div>',
  '<div className="form-group"><label>Display Screen</label><input type="text" required placeholder=\'e.g. 15.6" QHD 165Hz\' value={pDisplay} onChange={e => setPDisplay(e.target.value)} /></div>\n              <div className="form-group"><label>Stock Quantity</label><input type="number" required min="0" placeholder="e.g. 10" value={pStock} onChange={e => setPStock(e.target.value)} /></div>'
);

fs.writeFileSync('src/pages/AdminPage.tsx', code);
