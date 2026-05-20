const fs = require('fs');
let code = fs.readFileSync('src/pages/CheckoutPage.tsx', 'utf8');

code = code.replace(
  "const { error: itemsError } = await supabase.from('order_items').insert(itemsData);\n      if (itemsError) throw itemsError;",
  "const { error: itemsError } = await supabase.from('order_items').insert(itemsData);\n      if (itemsError) throw itemsError;\n\n      // Deduct stock\n      for (const item of cart) {\n        const currentStock = typeof item.stock === 'number' ? item.stock : 10;\n        const newStock = Math.max(0, currentStock - (item.quantity || 1));\n        await supabase.from('products').update({ stock: newStock }).eq('name', item.name);\n      }"
);

fs.writeFileSync('src/pages/CheckoutPage.tsx', code);
