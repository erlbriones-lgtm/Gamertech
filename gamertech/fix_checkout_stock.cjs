const fs = require('fs');
let code = fs.readFileSync('src/pages/CheckoutPage.tsx', 'utf8');

const oldStockLogic = `// Deduct stock
      for (const item of cart) {
        const currentStock = typeof item.stock === 'number' ? item.stock : 10;
        const newStock = Math.max(0, currentStock - (item.quantity || 1));
        await supabase.from('products').update({ stock: newStock }).eq('name', item.name);
      }`;

const newStockLogic = `// Deduct stock
      for (const item of cart) {
        // Fetch the absolute latest stock from DB to avoid cart staleness
        const { data: prodData } = await supabase.from('products').select('id, stock').eq('name', item.name).single();
        if (prodData) {
          const currentStock = typeof prodData.stock === 'number' ? prodData.stock : 10;
          const newStock = Math.max(0, currentStock - (item.quantity || 1));
          const { error: updateError } = await supabase.from('products').update({ stock: newStock }).eq('id', prodData.id);
          if (updateError) console.error('Failed to deduct stock:', updateError);
        }
      }`;

code = code.replace(oldStockLogic, newStockLogic);

fs.writeFileSync('src/pages/CheckoutPage.tsx', code);
