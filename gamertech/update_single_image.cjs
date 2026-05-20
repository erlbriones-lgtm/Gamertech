const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

// Read from .env
const envText = fs.readFileSync('.env', 'utf8');
const lines = envText.split('\n');
let url = '', key = '';
for (const line of lines) {
  if (line.startsWith('VITE_SUPABASE_URL=')) {
    url = line.split('=')[1].trim();
  }
  if (line.startsWith('VITE_SUPABASE_KEY=')) {
    key = line.split('=')[1].trim();
  }
}

const supabase = createClient(url, key);

const targetName = process.argv[2];
const newImageUrl = process.argv[3];

if (!targetName || !newImageUrl) {
  console.log('Usage: node update_single_image.cjs "Laptop Name" "New Image URL"');
  process.exit(1);
}

async function run() {
  console.log(`Searching for products matching: "${targetName}"...`);
  const { data: products, error } = await supabase
    .from('products')
    .select('id, name, image');
  
  if (error) {
    console.error('Error fetching products:', error);
    return;
  }

  const matches = products.filter(p => p.name.toLowerCase().includes(targetName.toLowerCase()));
  if (matches.length === 0) {
    console.log('No matching products found!');
    return;
  }

  console.log(`Found ${matches.length} matching product(s):`);
  for (const p of matches) {
    console.log(`- [ID: ${p.id}] ${p.name}`);
    console.log(`  Current image: ${p.image}`);
    console.log(`  Updating to  : ${newImageUrl}`);
    const { error: updateError } = await supabase
      .from('products')
      .update({ image: newImageUrl })
      .eq('id', p.id);

    if (updateError) {
      console.error(`  Error updating ID ${p.id}:`, updateError.message);
    } else {
      console.log(`  Successfully updated ID ${p.id}!`);
    }
  }
}

run();
