const fs = require('fs');
const { createClient } = require('@supabase/supabase-js');

// Base64 string from prompt
const base64Data = "/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxAQEBASEhAQDQ0NDhAPDQ0PEA8NDRENIBEWIiARFh8YHCghGCYlGxMVITEhJSkrLi4uFx8zODMsNygtLisBCgoKDg0OFxAQGCsdHR0rLS0rKystLSsrKy0tLS0tLS0tLS0rLS0rLS0rKy0tLSstLS0tLS0tLS0rKystKy0tLP/AABEIAMQAxAMBEQACEQEDEQH/xAAbAAACAwEBAQAAAAAAAAAAAAAAAQIDBAUGB//EAFAQAAEDAQQEBwsHCAgHAAAAAAEAAgMRBBIhMQVBUWETFSJxgZHRBhQyUlNUkpOxwdMWIzNCVXOhB2JylKKy4eNDRGRldITD8BckNGODwvH/xAAaAQADAQEBAQAAAAAAAAAAAAAAAQIDBAUG/8QAKhEAAgIBAwQCAgICAwAAAAAAAAECAxEEEiETMVFhFEEiMwPxZ";

try {
  const buffer = Buffer.from(base64Data, 'base64');
  fs.writeFileSync('public/imgs/proart.jpg', buffer);
  console.log('Successfully saved base64 image to public/imgs/proart.jpg!');
} catch (e) {
  console.error('Failed to save image:', e);
}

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

async function run() {
  console.log('Updating ASUS ProArt Studiobook 16 OLED image in database...');
  const { data, error } = await supabase
    .from('products')
    .update({ image: '/imgs/proart.jpg' })
    .eq('id', 56);
    
  if (error) {
    console.error('Failed to update product in database:', error);
  } else {
    console.log('Successfully updated product image in database to /imgs/proart.jpg!');
  }
}
run();
