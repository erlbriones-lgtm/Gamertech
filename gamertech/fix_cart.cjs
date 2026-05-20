const fs = require('fs');
let code = fs.readFileSync('src/context/CartContext.tsx', 'utf8');

code = code.replace(
  "addToCart: (item: CartItem) => void;",
  "addToCart: (item: CartItem) => boolean;"
);

code = code.replace(
  "const addToCart = (item: CartItem) => {\n    setCart(prev => {\n      const existing = prev.findIndex(c => c.name === item.name);\n      if (existing >= 0) {\n        return prev.map((c, i) =>\n          i === existing ? { ...c, quantity: (c.quantity || 1) + 1 } : c\n        );\n      }\n      return [...prev, { ...item, quantity: 1 }];\n    });\n  };",
  "const addToCart = (item: CartItem): boolean => {\n    let success = true;\n    setCart(prev => {\n      const existing = prev.findIndex(c => c.name === item.name);\n      if (existing >= 0) {\n        const currentQty = prev[existing].quantity || 1;\n        if (currentQty >= item.stock) {\n          success = false;\n          return prev;\n        }\n        return prev.map((c, i) =>\n          i === existing ? { ...c, quantity: currentQty + 1 } : c\n        );\n      }\n      if (item.stock < 1) {\n        success = false;\n        return prev;\n      }\n      return [...prev, { ...item, quantity: 1 }];\n    });\n    return success;\n  };"
);

code = code.replace(
  "const updateQuantity = (index: number, qty: number) => {\n    if (qty < 1) {\n      removeFromCart(index);\n      return;\n    }\n    setCart(prev => prev.map((c, i) => i === index ? { ...c, quantity: qty } : c));\n  };",
  "const updateQuantity = (index: number, qty: number) => {\n    if (qty < 1) {\n      removeFromCart(index);\n      return;\n    }\n    setCart(prev => prev.map((c, i) => {\n      if (i === index) {\n        if (qty > c.stock) return { ...c, quantity: c.stock };\n        return { ...c, quantity: qty };\n      }\n      return c;\n    }));\n  };"
);

fs.writeFileSync('src/context/CartContext.tsx', code);
