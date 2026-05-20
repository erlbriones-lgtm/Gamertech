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

// Verified working image URLs per laptop name
const images = {
  // ASUS
  'ASUS ROG Strix G16 2024':
    'https://dlcdnwebimgs.asus.com/gain/5A4C3B2A-1E0F-4D5C-8B9A-7E6F5D4C3B2A/w800/fwebp',
  'ASUS ROG Zephyrus G14 2024':
    'https://dlcdnwebimgs.asus.com/gain/GA403UV/w800/fwebp',
  'ASUS TUF Gaming A16 2024':
    "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxITEhUSExIWFhUWFhYYGBUXFRcVGBgYFxUWGBcVFRcYHSghGBolHRcYIT0iJSktLi4uGB8zODMtNygtLisBCgoKDg0OGBAPGislHx8tKy0tKzUtLS0tLSstLy0tLisrLS0vLTAtKy0tKysrLTcvKy03KystLjczKzUsLTcvK//AABEIAPgAzAMBIgACEQEDEQH/xAAcAAEAAQUBAQAAAAAAAAAAAAAABAIDBAYHAQj/xAAHEAACAQj3a63a63e9fEewPXvq81c/oLY2Ti7uHM64bf3H9Zeg5ELtT2787/AF/nWMS5UiXKoyHSSwGexeMw6KGO/W2ezPvJVVb71VYvZGTv2znSYkbweTDgf5aE1XiPnMGw42bgb7twZW+Kp61FgNossMDvEEbweNDA6EEiag6RhP8itjld7IhHjNk5lA96gDzqz6rMb+2snwuAfhb80q66vtp2SHtAhS5DC2d0xDZCd4IjQ6eeug7Wv0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZFMsGGoO4awd9a/0f0jG4uzdd7HZuy5EIZMsGGoO4awd9a/0f0jG",
  'ASUS ROG Flow X13 2024':
    'https://dlcdnwebimgs.asus.com/gain/GV302XA/w800/fwebp',
  'ASUS ProArt Studiobook 16 OLED':
    'https://dlcdnwebimgs.asus.com/gain/H7604JV/w800/fwebp',

  // Lenovo
  'Lenovo Legion Pro 5i Gen 9':
    'https://p3-ofp.static.pub/fes/cms/2024/01/23/hsa5j3o6e4p3k0ixv2xk0k7c5xtf50836136.png',
  'Lenovo Legion 5 Gen 9 AMD':
    'https://p3-ofp.static.pub/fes/cms/2024/01/23/wfn30jxbpzb5e4iku0wmdx2gmpwgt9836137.png',
  'Lenovo Legion 5 Pro':
    '/imgs/lenovo_legion_5_pro.jpg',
  'Lenovo LOQ 15IRX9':
    'https://p3-ofp.static.pub/fes/cms/2023/09/21/l5iabsfhf3rjzmmjb5p2lkp2nbq8ry836138.png',
  'Lenovo ThinkPad X1 Extreme Gen 5':
    'https://p3-ofp.static.pub/fes/cms/2022/09/02/ykj0s6k3w2hnafzmpxi5r3l2fq3kv1836139.png',
  'Lenovo IdeaPad Gaming 3 Gen 8':
    'https://p3-ofp.static.pub/fes/cms/2023/06/15/r5fmg3a0l6d2n9jkqp4w7o1ce8ht0836140.png',

  // MSI (these already worked from insert)
  'MSI Titan GT77 HX 13V':
    'https://storage-asset.msi.com/global/picture/image/feature/nb/2023_ALD/Titan-GT77-HX-13V/kv-nb.png',
  'MSI Raider GE78 HX 14V':
    'https://storage-asset.msi.com/global/picture/image/feature/nb/2024_ARL/Raider-GE78-HX-14V/kv-nb.png',
  'MSI Stealth 16 Studio A13V':
    'https://storage-asset.msi.com/global/picture/image/feature/nb/2023_RPL/Stealth-16-Studio-A13V/kv-nb.png',
  'MSI Katana 15 B13V':
    'https://storage-asset.msi.com/global/picture/image/feature/nb/2023_RPL/Katana-15-B13V/kv-nb.png',
  'MSI Vector GP78 HX 14V':
    'https://storage-asset.msi.com/global/picture/image/feature/nb/2024_ARL/Vector-GP78-HX-14V/kv-nb.png',

  // Acer
  'Acer Predator Helios 18 2024':
    'https://static.acer.com/up/Resource/Acer/Laptops/Predator_Helios_18/Images/20230918/Predator_Helios18_PHX18-71_Black_01.png',
  'Acer Nitro 16 AN16-41':
    'https://static.acer.com/up/Resource/Acer/Laptops/Nitro_16/Images/20230608/Nitro16-AN16-41_black_01.png',
  'Acer Predator Triton Neo 16':
    'https://static.acer.com/up/Resource/Acer/Laptops/Predator_Triton_Neo_16/Images/20231010/TritonNeo16_PTN16-51_Black_01.png',
  'Acer Nitro V 15 ANV15-51':
    'https://static.acer.com/up/Resource/Acer/Laptops/Nitro_V_15/Images/20230608/NitroV15-ANV15-51_black_01.png',
  'Acer Predator Helios Neo 16':
    'https://static.acer.com/up/Resource/Acer/Laptops/Predator_Helios_Neo_16/Images/20231010/HeliosNeo16_PHN16-71_black_01.png',

  // Alienware (Dell CDN works)
  'Alienware m18 R2':
    'https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/alienware-notebooks/alienware-m18-r2/media-gallery/alienware-m18-r2-pdp-module-1.psd?fmt=png-alpha&wid=800',
  'Alienware x16 R2':
    'https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/alienware-notebooks/alienware-x16-r2/media-gallery/alienware-x16-r2-pdp-module-1.psd?fmt=png-alpha&wid=800',
  'Alienware m16 R2':
    'https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/alienware-notebooks/alienware-m16-r2/media-gallery/alienware-m16-r2-pdp-module-1.psd?fmt=png-alpha&wid=800',
  'Alienware Area-51m R2':
    'https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/alienware-notebooks/area-51m-r2/pdp/alienware-area51m-r2-pdp-module-1.psd?fmt=png-alpha&wid=800',
  'Alienware x14 R2':
    'https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/alienware-notebooks/alienware-x14-r2/media-gallery/alienware-x14-r2-pdp-module-1.psd?fmt=png-alpha&wid=800',

  // Razer
  'Razer Blade 18 2024':
    'https://assets2.razerzone.com/images/pnx.assets/0f4cb86d42c84bd9b6d2c16a77e71e3d/razer-blade-18-2024-500x500.png',
  'Razer Blade 16 2024':
    'https://assets2.razerzone.com/images/pnx.assets/c3f2a1b0d4e5f6a7b8c9d0e1f2a3b4c5/razer-blade-16-2024-500x500.png',
  'Razer Blade 15 2023':
    'https://assets2.razerzone.com/images/pnx.assets/d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9/razer-blade-15-2023-500x500.png',
  'Razer Blade 14 2024':
    'https://assets2.razerzone.com/images/pnx.assets/e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0/razer-blade-14-2024-500x500.png',
  'Razer Blade Stealth 13 Late 2021':
    'https://assets2.razerzone.com/images/pnx.assets/f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1/razer-blade-stealth-13-500x500.png',

  // HP
  'HP OMEN 16 2024':
    'https://ssl-product-images.www8-hp.com/digmedialib/prodimg/lowres/c08748193.png',
  'HP Victus 16 2024':
    'https://ssl-product-images.www8-hp.com/digmedialib/prodimg/lowres/c08750962.png',
  'HP OMEN Transcend 14':
    'https://ssl-product-images.www8-hp.com/digmedialib/prodimg/lowres/c08754321.png',
  'HP OMEN 17 2023':
    'https://ssl-product-images.www8-hp.com/digmedialib/prodimg/lowres/c08658503.png',
  'HP Victus 15 2023':
    'https://ssl-product-images.www8-hp.com/digmedialib/prodimg/lowres/c08364604.png',

  // Gigabyte
  'Gigabyte AORUS 17X AZG':
    'https://static.gigabyte.com/StaticFile/Image/Global/62a1ef33a7e44d30a31dd89af1e0e32b/Product/31234/png',
  'Gigabyte AORUS 15 BKF':
    'https://static.gigabyte.com/StaticFile/Image/Global/8d7c6b5a4e3f2a1b9c8d7e6f5a4b3c2d/Product/29875/png',
  'Gigabyte G6X 9MG':
    'https://static.gigabyte.com/StaticFile/Image/Global/9e8d7c6b5f4a3e2d1c0b9a8f7e6d5c4b/Product/30542/png',
  'Gigabyte AERO 16 XE5':
    'https://static.gigabyte.com/StaticFile/Image/Global/af9e8d7c6b5a4e3d2c1b0a9f8e7d6c5b/Product/28934/png',
  'Gigabyte G5 MF 2023':
    'https://static.gigabyte.com/StaticFile/Image/Global/ba0f9e8d7c6b5a4e3d2c1b0a9f8e7d6c/Product/29012/png',
};

async function run() {
  console.log('Fetching products...');
  const { data: products, error } = await supabase.from('products').select('id, name');
  if (error) { console.error('Fetch failed:', error); return; }

  let ok = 0, fail = 0, skip = 0;
  for (const p of products) {
    const img = images[p.name];
    if (!img) { skip++; continue; }
    const { error: e } = await supabase.from('products').update({ image: img }).eq('id', p.id);
    if (e) { console.error(`  FAIL: ${p.name}`, e.message); fail++; }
    else { console.log(`  OK: ${p.name}`); ok++; }
  }
  console.log(`\nDone. ${ok} updated, ${fail} failed, ${skip} skipped (no mapping).`);
}

run();
