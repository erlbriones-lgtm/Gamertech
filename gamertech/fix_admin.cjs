const fs = require('fs');
let code = fs.readFileSync('src/pages/AdminPage.tsx', 'utf8');

code = code.replace(
  "const [pDisplay, setPDisplay] = useState('');",
  "const [pDisplay, setPDisplay] = useState('');\n  const [pStock, setPStock] = useState('10');"
);

code = code.replace(
  "cpu: pCpu, gpu: pGpu, ram: pRam, storage: pStorage, display: pDisplay,",
  "cpu: pCpu, gpu: pGpu, ram: pRam, storage: pStorage, display: pDisplay, stock: parseInt(pStock) || 0,"
);

code = code.replace(
  "setPName(''); setPPrice(''); setPImage(''); setPCpu(''); setPGpu(''); setPRam(''); setPStorage(''); setPDisplay('');",
  "setPName(''); setPPrice(''); setPImage(''); setPCpu(''); setPGpu(''); setPRam(''); setPStorage(''); setPDisplay(''); setPStock('10');"
);

// Add the input to the form
code = code.replace(
  '<div className="form-group">\n                <label>Display</label>\n                <input type="text" placeholder="e.g. 15.6\\" QHD 240Hz" required value={pDisplay} onChange={e => setPDisplay(e.target.value)} />\n              </div>',
  '<div className="form-group">\n                <label>Display</label>\n                <input type="text" placeholder="e.g. 15.6\\" QHD 240Hz" required value={pDisplay} onChange={e => setPDisplay(e.target.value)} />\n              </div>\n              <div className="form-group">\n                <label>Stock Quantity</label>\n                <input type="number" min="0" required value={pStock} onChange={e => setPStock(e.target.value)} />\n              </div>'
);

// Update Inventory Table Headers
code = code.replace(
  '<th>Product</th><th>Name</th><th>Price</th><th>Units Sold</th>',
  '<th>Product</th><th>Name</th><th>Price</th><th>Stock</th><th>Units Sold</th>'
);

// Update Inventory Table Body
code = code.replace(
  '<td style={{ padding: \'10px 15px\', color: \'var(--primary)\' }}>{product.price}</td>\n                      <td style={{ padding: \'10px 15px\' }}><span className="sold-badge">{totalSold} units</span></td>',
  '<td style={{ padding: \'10px 15px\', color: \'var(--primary)\' }}>{product.price}</td>\n                      <td style={{ padding: \'10px 15px\' }}><span className="sold-badge" style={{ background: (product.stock || 0) <= 0 ? "rgba(255, 75, 43, 0.2)" : "", color: (product.stock || 0) <= 0 ? "var(--danger)" : "", border: (product.stock || 0) <= 0 ? "1px solid var(--danger)" : "" }}>{product.stock ?? 10} left</span></td>\n                      <td style={{ padding: \'10px 15px\' }}><span className="sold-badge">{totalSold} units</span></td>'
);

// And we need an Out of Stock tag in StorePage!
// Let's do that in a separate script.
fs.writeFileSync('src/pages/AdminPage.tsx', code);
