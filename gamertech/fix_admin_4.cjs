const fs = require('fs');
let code = fs.readFileSync('src/pages/AdminPage.tsx', 'utf8');

code = code.replace(
  /<td style=\{\{ padding: '10px 15px' \}\}>\s*<span className="sold-badge".*?<\/span>\s*<\/td>/s,
  `<td style={{ padding: '10px 15px' }}>
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      <input type="number" min="0" defaultValue={product.stock ?? 10} onBlur={(e) => {
        const newStock = parseInt(e.target.value) || 0;
        updateProductStock(product.id, newStock);
      }} style={{ width: "60px", padding: "4px", background: "rgba(0,0,0,0.3)", border: "1px solid var(--border)", color: "white", borderRadius: "4px" }} />
      {(product.stock ?? 10) <= 0 && <span style={{ color: "var(--danger)", fontSize: "12px", fontWeight: "bold" }}>OUT OF STOCK</span>}
    </div>
  </td>`
);

fs.writeFileSync('src/pages/AdminPage.tsx', code);
