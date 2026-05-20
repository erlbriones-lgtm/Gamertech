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

const newLaptops = [
  {
    name: 'ASUS ROG Strix SCAR 17',
    price: '₱165,000',
    image: 'https://c1.neweggimages.com/ProductImage/34-233-555-01.jpg',
    cpu: 'AMD Ryzen 9 7945HX',
    gpu: 'NVIDIA RTX 4080',
    ram: '32GB DDR5',
    storage: '1TB PCIe 4.0 NVMe',
    display: '17.3" QHD 240Hz',
    stock: 10
  },
  {
    name: 'Gigabyte AORUS 15',
    price: '₱98,000',
    image: 'https://c1.neweggimages.com/ProductImage/34-233-555-01.jpg',
    cpu: 'Intel Core i7-13700H',
    gpu: 'NVIDIA RTX 4070',
    ram: '16GB DDR5',
    storage: '1TB Gen4 M.2 NVMe',
    display: '15.6" QHD 165Hz',
    stock: 10
  },
  {
    name: 'Lenovo Legion Pro 7i',
    price: '₱145,000',
    image: 'https://c1.neweggimages.com/ProductImage/34-840-208-01.jpg',
    cpu: 'Intel Core i9-13900HX',
    gpu: 'NVIDIA RTX 4080',
    ram: '32GB DDR5',
    storage: '2TB NVMe SSD',
    display: '16" WQXGA 240Hz',
    stock: 10
  },
  {
    name: 'MSI Cyborg 15',
    price: '₱55,000',
    image: 'https://c1.neweggimages.com/ProductImage/34-156-430-01.jpg',
    cpu: 'Intel Core i7-12650H',
    gpu: 'NVIDIA RTX 4060',
    ram: '16GB DDR5',
    storage: '512GB PCIe Gen4',
    display: '15.6" FHD 144Hz',
    stock: 10
  }
];

async function run() {
  console.log('Inserting laptops into Supabase products table...');
  const { data, error } = await supabase.from('products').insert(newLaptops);
  if (error) {
    console.error('Failed to insert laptops:', error);
  } else {
    console.log('Successfully inserted new laptops!', data);
  }
}
run();
