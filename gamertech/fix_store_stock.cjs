const fs = require('fs');
let code = fs.readFileSync('src/pages/StorePage.tsx', 'utf8');

// Display stock left on the store page product card
code = code.replace(
  '<div className="price-tag">{p.price}</div>',
  '<div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "1.5rem" }}>\n                  <div className="price-tag" style={{ margin: 0 }}>{p.price}</div>\n                  <div style={{ color: (p.stock ?? 10) <= 3 ? "var(--danger)" : "var(--primary)", fontSize: "0.85rem", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1px", background: "rgba(0,0,0,0.3)", padding: "4px 8px", borderRadius: "4px", border: `1px solid ${(p.stock ?? 10) <= 3 ? "var(--danger)" : "var(--primary-dim)"}` }}>\n                    {(p.stock ?? 10) <= 0 ? "Out of Stock" : `${p.stock ?? 10} Left`}\n                  </div>\n                </div>'
);

fs.writeFileSync('src/pages/StorePage.tsx', code);
