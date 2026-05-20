const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

const envText = fs.readFileSync('.env', 'utf8');
const lines = envText.split('\n');
let url = '', key = '';
for (const line of lines) {
  if (line.startsWith('VITE_SUPABASE_URL=')) url = line.split('=')[1].trim();
  if (line.startsWith('VITE_SUPABASE_KEY=')) key = line.split('=')[1].trim();
}

const supabase = createClient(url, key);

async function run() {
  const { data, error } = await supabase.from('products').select('name, image');
  if (error) {
    console.error('Error:', error);
    return;
  }
  console.log('--- ASUS & LENOVO PRODUCTS IN DB ---');
  for (const p of data) {
    if (p.name.includes('ASUS') || p.name.includes('Lenovo')) {
      console.log(`[${p.name}]: ${p.image}`);
    }
  }
}
run();
