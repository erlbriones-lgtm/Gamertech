const fs = require('fs');
let code = fs.readFileSync('src/pages/AdminPage.tsx', 'utf8');

// Add update function
code = code.replace(
  'const loadInventory = async () => {',
  'const updateProductStock = async (id: number, newStock: number) => {\n    try {\n      const { error } = await supabase.from(\'products\').update({ stock: newStock }).eq(\'id\', id);\n      if (error) throw error;\n      setInventoryItems(prev => prev.map(item => item.product.id === id ? { ...item, product: { ...item.product, stock: newStock } } : item));\n      showToast(\'Stock updated successfully!\', \'success\');\n    } catch (e: any) {\n      showToast(\'Error updating stock: \' + e.message, \'error\');\n    }\n  };\n\n  const loadInventory = async () => {'
);

// Update table row to have an input for stock
code = code.replace(
  '<span className="sold-badge" style={{ background: (product.stock ?? 10) <= 0 ? "rgba(255, 75, 43, 0.2)" : "", color: (product.stock ?? 10) <= 0 ? "var(--danger)" : "", border: (product.stock ?? 10) <= 0 ? "1px solid var(--danger)" : "" }}>{product.stock ?? 10} left</span>',
  '<div style={{ display: "flex", alignItems: "center", gap: "8px" }}>\n                          <input type="number" min="0" value={product.stock ?? 10} onChange={(e) => {\n                            const newStock = parseInt(e.target.value) || 0;\n                            updateProductStock(product.id, newStock);\n                          }} style={{ width: "60px", padding: "4px", background: "rgba(0,0,0,0.3)", border: "1px solid var(--border)", color: "white", borderRadius: "4px" }} />\n                          {(product.stock ?? 10) <= 0 && <span style={{ color: "var(--danger)", fontSize: "12px", fontWeight: "bold" }}>OUT OF STOCK</span>}\n                        </div>'
);

fs.writeFileSync('src/pages/AdminPage.tsx', code);
