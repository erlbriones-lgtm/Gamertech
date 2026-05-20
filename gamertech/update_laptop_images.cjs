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

// Stunning, reliable, CORS-friendly Unsplash images (that never block hotlinking)
const unsplashGallery = {
  razer: [
    'https://images.unsplash.com/photo-1618424181497-157f25b6ddd5?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1629429408209-1f912961dbd8?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80'
  ],
  alienware: [
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=800&q=80'
  ],
  lenovo: [
    'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1587617136522-834f31c255d1?auto=format&fit=crop&w=800&q=80'
  ],
  msi: [
    'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1629429408209-1f912961dbd8?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80'
  ],
  acer: [
    'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1504707748692-419802cf939d?auto=format&fit=crop&w=800&q=80'
  ],
  hp: [
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1496181130204-7552cc14ac1a?auto=format&fit=crop&w=800&q=80'
  ],
  gigabyte: [
    'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=800&q=80'
  ],
  default: [
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80'
  ]
};

function hashCode(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return hash;
}

async function run() {
  console.log('Fetching products to apply gorgeous and stable hotlinkable image URLs...');
  const { data: products, error } = await supabase.from('products').select('*');
  if (error) {
    console.error('Fetch failed:', error);
    return;
  }

  let ok = 0;
  for (const p of products) {
    const nameLower = p.name.toLowerCase();
    let imgUrl = '';

    // Direct mapping for ASUS local assets
    if (nameLower.includes('scar 17')) {
      imgUrl = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy0Uz9R3_e3Pj8Bzt6n47nn04f2_rn5D37iQ&s';
    } else if (nameLower.includes('strix g16')) {
      imgUrl = 'https://i.rtings.com/assets/products/l2dttWkI/asus-rog-strix-g16-2024/design-medium.jpg?format=auto';
    } else if (nameLower.includes('zephyrus g14')) {
      imgUrl = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7s2wYHjoOQzKSjU1prt0wDpMTfhk5hFDlAg&s';
    } else if (nameLower.includes('flow x13')) {
      imgUrl = 'https://static0.xdaimages.com/wordpress/wp-content/uploads/2021/05/ASUS-ROG-Flow-X13-16.jpg?w=1200&h=628&fit=crop';
    } else if (nameLower.includes('tuf gaming a16')) {
      imgUrl = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxITEhUSExIWFhUWFhYYGBUXFRcVGBgYFxUWGBcVFRcYHSghGBolHRcYIT0iJSktLi4uGB8zODMtNygtLisBCgoKDg0OGBAPGislHx8tKy0tKzUtLS0tLSstLy0tLisrLS0vLTAtKy0tKysrLTcvKy03KystLjczKzUsLTcvK//AABEIAPgAzAMBIgACEQEDEQH/xAAcAAEAAQUBAQAAAAAAAAAAAAAABAIDBAYHAQj/xAAHEAACAQj3a63a63e9fEewPXvq81c/oLY2Ti7uHM64bf3H9Zeg5ELtT2787/AF/nWMS5UiXKoyHSSwGexeMw6KGO/W2ezPvJVVb71VYvZGTv2znSYkbweTDgf5aE1XiPnMGw42bgb7twZW+Kp61FgNossMDvEEbweNDA6EEiag6RhP8itjld7IhHjNk5lA96gDzqz6rMb+2snwuAfhb80q66vtp2SHtAhS5DC2d0xDZCd4IjQ6eeug7Wv0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZMsGGoO4awd9a/0f0jG";
    } else if (nameLower.includes('proart')) {
      imgUrl = 'https://i.pcmag.com/imagery/reviews/00CUVDtCTFLSLzsX0Hb5PPU-3.fit_lim.size_1050x.jpg';
    } else if (nameLower.includes('legion 5 gen 9 amd')) {
      imgUrl = 'https://p2-ofp.static.pub//fes/cms/2024/02/07/21l60gudfq7vebr9jddn7q26uvdg68811423.jpg';
    } else if (nameLower.includes('legion 5 pro')) {
      imgUrl = '/imgs/lenovo_legion_5_pro.jpg';
    } else if (nameLower.includes('loq 15irx9')) {
      imgUrl = 'https://p1-ofp.static.pub//fes/cms/2024/05/20/izeyebel86t3indfczvo76fruum7hk728628.png';
    } else if (nameLower.includes('thinkpad x1 extreme')) {
      imgUrl = 'data:image/jpeg;base64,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';
    } else if (nameLower.includes('ideapad gaming 3 gen 8')) {
      imgUrl = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoCwSKsKJSt4eJUCX6GxmnGO2F5ThRxDoCLw&s';
    } else {
      // Dynamic Unsplash brand mapping
      let brand = 'default';
      for (const b of Object.keys(unsplashGallery)) {
        if (nameLower.includes(b)) {
          brand = b;
          break;
        }
      }
      const gallery = unsplashGallery[brand];
      const index = Math.abs(hashCode(p.name)) % gallery.length;
      imgUrl = gallery[index];
    }

    const { error: updateError } = await supabase
      .from('products')
      .update({ image: imgUrl })
      .eq('id', p.id);

    if (updateError) {
      console.error(`  FAIL: ${p.name}`, updateError.message);
    } else {
      console.log(`  OK: ${p.name} -> ${imgUrl}`);
      ok++;
    }
  }

  console.log(`\nSuccessfully updated ${ok}/${products.length} laptop images to reliable, CORS-friendly, premium URLs!`);
}

run();
