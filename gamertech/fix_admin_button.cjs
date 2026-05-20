const fs = require('fs');
let code = fs.readFileSync('src/pages/AdminPage.tsx', 'utf8');

// 1. Define the StockControl component right after the imports
const stockControlComponent = `
function StockControl({ product, onUpdate }: { product: any, onUpdate: (id: number, stock: number) => void }) {
  const [val, setVal] = useState(product.stock ?? 10);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      <input 
        type="number" 
        min="0" 
        value={val} 
        onChange={e => setVal(parseInt(e.target.value) || 0)} 
        style={{ width: "60px", padding: "4px", background: "rgba(0,0,0,0.3)", border: "1px solid var(--border)", color: "white", borderRadius: "4px" }} 
      />
      <button 
        onClick={() => onUpdate(product.id, val)} 
        style={{ padding: "4px 8px", background: "var(--primary)", color: "var(--bg-dark)", border: "none", borderRadius: "4px", cursor: "pointer", fontWeight: "bold", fontSize: "11px" }}
      >
        OK
      </button>
      {(product.stock ?? 10) <= 0 && <span style={{ color: "var(--danger)", fontSize: "12px", fontWeight: "bold" }}>OUT OF STOCK</span>}
    </div>
  );
}

export default function AdminPage() {`;

code = code.replace('export default function AdminPage() {', stockControlComponent);

// 2. Replace the inline input with the StockControl component
const oldInlineControlRegex = /<div style=\{\{ display: "flex", alignItems: "center", gap: "8px" \}\}>\s*<input type="number" min="0" defaultValue=\{product\.stock \?\? 10\} onBlur=\{\(e\) => \{\s*const newStock = parseInt\(e\.target\.value\) \|\| 0;\s*updateProductStock\(product\.id, newStock\);\s*\}\} style=\{\{ width: "60px", padding: "4px", background: "rgba\(0,0,0,0\.3\)", border: "1px solid var\(--border\)", color: "white", borderRadius: "4px" \}\} \/>\s*\{\(product\.stock \?\? 10\) <= 0 && <span style=\{\{ color: "var\(--danger\)", fontSize: "12px", fontWeight: "bold" \}\}>OUT OF STOCK<\/span>\}\s*<\/div>/s;

code = code.replace(oldInlineControlRegex, '<StockControl product={product} onUpdate={updateProductStock} />');

fs.writeFileSync('src/pages/AdminPage.tsx', code);
