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

const newAsusLaptops = [
  {
    name: 'ASUS ROG Strix G16 2024',
    price: '₱115,000',
    image: 'https://dlcdnwebimgs.asus.com/gain/CFE9CB59-216D-4AC9-AEAE-10054506055C/w1000/h732',
    cpu: 'Intel Core i9-14900HX',
    gpu: 'NVIDIA RTX 4060',
    ram: '16GB DDR5',
    storage: '1TB PCIe 4.0 NVMe',
    display: '16" WQXGA 240Hz',
    stock: 10
  },
  {
    name: 'ASUS TUF Gaming A16 2024',
    price: '₱62,000',
    image: 'https://dlcdnwebimgs.asus.com/gain/7f8d804d-3316-4841-bc31-e931d0929719/',
    cpu: 'AMD Ryzen 9 8945HS',
    gpu: 'NVIDIA RTX 4060',
    ram: '16GB DDR5',
    storage: '512GB PCIe Gen4',
    display: '16" WUXGA 165Hz',
    stock: 10
  },
  {
    name: 'ASUS ROG Flow X13 2024',
    price: '₱105,000',
    image: 'https://dlcdnwebimgs.asus.com/gain/4FFC73D1-72FE-4217-B5E3-A504DE41221D',
    cpu: 'AMD Ryzen 9 7940HS',
    gpu: 'NVIDIA RTX 4060',
    ram: '16GB LPDDR5X',
    storage: '1TB PCIe 4.0 SSD',
    display: '13.4" QHD+ Touch 165Hz',
    stock: 8
  },
  {
    name: 'ASUS ProArt Studiobook 16 OLED',
    price: '₱155,000',
    image: 'https://dlcdnwebimgs.asus.com/gain/70A5F9BC-8495-46D9-BCA6-A30B48A145C8',
    cpu: 'Intel Core i9-13980HX',
    gpu: 'NVIDIA RTX 4070',
    ram: '32GB DDR5',
    storage: '2TB PCIe 4.0 NVMe',
    display: '16" 3.2K OLED 120Hz',
    stock: 6
  }
];

async function run() {
  console.log('Updating ASUS ROG Zephyrus G14 image URL...');
  const { data: updateData, error: updateError } = await supabase
    .from('products')
    .update({ image: 'https://i.pcmag.com/imagery/reviews/06n6ndAJmuUvKYLGv1njcn0-1..v1710540681.jpg' })
    .eq('id', 2);
    
  if (updateError) {
    console.error('Failed to update Zephyrus G14 image:', updateError);
  } else {
    console.log('Successfully updated Zephyrus G14 image!');
  }

  console.log('Inserting new premium ASUS laptops into products table...');
  const { data: insertData, error: insertError } = await supabase
    .from('products')
    .insert(newAsusLaptops);
    
  if (insertError) {
    console.error('Failed to insert new ASUS laptops:', insertError);
  } else {
    console.log('Successfully inserted new premium ASUS laptops!');
  }
}
run();
