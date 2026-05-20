const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

const envText = fs.readFileSync('.env', 'utf8');
const lines = envText.split('\n');
let url = '', key = '';
for (const line of lines) {
  if (line.startsWith('VITE_SUPABASE_URL=')) url = line.split('=')[1].trim();
  if (line.startsWith('VITE_SUPABASE_KEY=')) key = line.split('=')[1].trim();
}
const supabase = createClient(url, key);

const imgsDir = path.join(__dirname, 'public', 'imgs', 'laptops');

async function run() {
  const files = fs.readdirSync(imgsDir);
  console.log(`Found ${files.length} images.`);

  const { data: products, error } = await supabase.from('products').select('*');
  if (error) {
    console.error('Fetch failed:', error);
    return;
  }
  
  let ok = 0;
  for (const product of products) {
    // Find matching image based on exact name match (ignoring extensions)
    const matchingFile = files.find(f => {
      const nameWithoutExt = path.basename(f, path.extname(f));
      return nameWithoutExt.toLowerCase() === product.name.toLowerCase();
    });

    if (matchingFile) {
      const imgUrl = `/imgs/laptops/${encodeURIComponent(matchingFile)}`;
      const { error: updateError } = await supabase
        .from('products')
        .update({ image: imgUrl })
        .eq('id', product.id);

      if (updateError) {
        console.error(`  FAIL: ${product.name}`, updateError.message);
      } else {
        console.log(`  OK: ${product.name} -> ${imgUrl}`);
        ok++;
      }
    } else {
      console.warn(`  WARNING: No image found for ${product.name}`);
    }
  }

  console.log(`\nSuccessfully updated ${ok} product images.`);
}

run();
