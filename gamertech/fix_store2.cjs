const fs = require('fs');
let code = fs.readFileSync('src/pages/StorePage.tsx', 'utf8');

code = code.replace(
  "addToCart({ name: product.name, price: product.price, image: product.image, quantity: 1 });\n    showToast(`${product.name} added to cart`, 'success');\n    setAddedIndex(index);\n    if (timerRef.current) clearTimeout(timerRef.current);\n    timerRef.current = setTimeout(() => setAddedIndex(null), 1000);",
  "const stock = typeof product.stock === 'number' ? product.stock : 10;\n    const success = addToCart({ name: product.name, price: product.price, image: product.image, quantity: 1, stock });\n    if (success) {\n      showToast(`${product.name} added to cart`, 'success');\n      setAddedIndex(index);\n      if (timerRef.current) clearTimeout(timerRef.current);\n      timerRef.current = setTimeout(() => setAddedIndex(null), 1000);\n    } else {\n      showToast(`Cannot add ${product.name}, stock limit reached.`, 'error');\n    }"
);

fs.writeFileSync('src/pages/StorePage.tsx', code);
