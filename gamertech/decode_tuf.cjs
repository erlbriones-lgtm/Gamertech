const fs = require('fs');
const { createClient } = require('@supabase/supabase-js');

// Base64 string from prompt (stripping prefix if present)
const rawBase64 = "data:image/jpeg;base64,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";

const cleanBase64 = rawBase64.replace(/^data:image\/[a-z]+;base64,/, '');
const buffer = Buffer.from(cleanBase64, 'base64');

// Ensure public/imgs directory exists (though we know it does)
if (!fs.existsSync('public/imgs')) {
  fs.mkdirSync('public/imgs', { recursive: true });
}

// Write the image file
const imgPath = 'public/imgs/asus_tuf_gaming_a16_2024.jpg';
fs.writeFileSync(imgPath, buffer);
console.log(`Saved decoded image to ${imgPath}`);

// Get Supabase credentials
const envText = fs.readFileSync('.env', 'utf8');
const lines = envText.split('\n');
let url = '', key = '';
for (const line of lines) {
  if (line.startsWith('VITE_SUPABASE_URL=')) url = line.split('=')[1].trim();
  if (line.startsWith('VITE_SUPABASE_KEY=')) key = line.split('=')[1].trim();
}

const supabase = createClient(url, key);

async function run() {
  const { data, error } = await supabase
    .from('products')
    .update({ image: '/imgs/asus_tuf_gaming_a16_2024.jpg' })
    .eq('id', 15); // Product ID 15 is verified to be ASUS TUF Gaming A16 2024

  if (error) {
    console.error('Database update failed:', error);
  } else {
    console.log('Database updated successfully for ASUS TUF Gaming A16 2024!');
  }
}

run();
