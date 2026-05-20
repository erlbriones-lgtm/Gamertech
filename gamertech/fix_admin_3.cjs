const fs = require('fs');
let code = fs.readFileSync('src/pages/AdminPage.tsx', 'utf8');

code = code.replace(
  '<thead><tr><th>Image</th><th>Laptop Name</th><th>Price</th><th>Total Sold</th></tr></thead>',
  '<thead><tr><th>Image</th><th>Laptop Name</th><th>Price</th><th>Stock</th><th>Total Sold</th></tr></thead>'
);

code = code.replace(
  '<td colSpan={4} style={{ textAlign: \'center\', padding: \'20px\', color: \'#888\' }}>No laptops in inventory.</td>',
  '<td colSpan={5} style={{ textAlign: \'center\', padding: \'20px\', color: \'#888\' }}>No laptops in inventory.</td>'
);

code = code.replace(
  '<td style={{ padding: \'10px 15px\', color: \'var(--primary)\' }}>{product.price}</td>\n                      <td style={{ padding: \'10px 15px\' }}><span className="sold-badge">{totalSold} units</span></td>',
  '<td style={{ padding: \'10px 15px\', color: \'var(--primary)\' }}>{product.price}</td>\n                      <td style={{ padding: \'10px 15px\' }}><span className="sold-badge" style={{ background: (product.stock ?? 10) <= 0 ? "rgba(255, 75, 43, 0.2)" : "", color: (product.stock ?? 10) <= 0 ? "var(--danger)" : "", border: (product.stock ?? 10) <= 0 ? "1px solid var(--danger)" : "" }}>{product.stock ?? 10} left</span></td>\n                      <td style={{ padding: \'10px 15px\' }}><span className="sold-badge">{totalSold} units</span></td>'
);

// We should also allow the Admin to UPDATE the stock?
// For now, I'll add an "Add Stock" button for quick updates.

fs.writeFileSync('src/pages/AdminPage.tsx', code);
