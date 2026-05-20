const fs = require('fs');
let code = fs.readFileSync('src/pages/StorePage.tsx', 'utf8');

// Replace the stock badge
code = code.replace(
  '<div style={{ color: (p.stock ?? 10) <= 3 ? "var(--danger)" : "var(--primary)", fontSize: "0.85rem", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1px", background: "rgba(0,0,0,0.3)", padding: "4px 8px", borderRadius: "4px", border: `1px solid ${(p.stock ?? 10) <= 3 ? "var(--danger)" : "var(--primary-dim)"}` }}>\n                    {(p.stock ?? 10) <= 0 ? "Out of Stock" : `${p.stock ?? 10} Left`}\n                  </div>',
  '<div style={{ color: (p.stock ?? 10) <= 0 ? "#ff2a2a" : (p.stock ?? 10) <= 3 ? "var(--warning)" : "var(--primary)", fontSize: "0.85rem", fontWeight: "900", textTransform: "uppercase", letterSpacing: "1px", background: (p.stock ?? 10) <= 0 ? "rgba(255, 42, 42, 0.15)" : "rgba(0,0,0,0.3)", padding: "4px 8px", borderRadius: "4px", border: `1px solid ${(p.stock ?? 10) <= 0 ? "#ff2a2a" : (p.stock ?? 10) <= 3 ? "var(--warning)" : "var(--primary-dim)"}` }}>\n                    {(p.stock ?? 10) <= 0 ? "OUT OF STOCK" : `${p.stock ?? 10} Left`}\n                  </div>'
);

// Replace the out of stock button
code = code.replace(
  '<button className="btn-cyber out-of-stock" disabled style={{ borderColor: "var(--danger)", color: "var(--danger)", cursor: "not-allowed" }}>',
  '<button className="btn-cyber out-of-stock" disabled style={{ background: "rgba(255, 42, 42, 0.1)", borderColor: "#ff2a2a", color: "#ff2a2a", cursor: "not-allowed", textShadow: "0 0 10px rgba(255,42,42,0.5)" }}>'
);

fs.writeFileSync('src/pages/StorePage.tsx', code);
