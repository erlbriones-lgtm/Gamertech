const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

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

async function run() {
  const { data, error } = await supabase.from('products').select('*').ilike('name', '%ASUS%');
  if (error) {
    console.error('Error fetching products:', error);
  } else {
    console.log(JSON.stringify(data, null, 2));
  }
}
run();
