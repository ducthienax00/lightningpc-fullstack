// === DANH SÁCH BO MẠCH CHỦ (MAINBOARD) - CHÍNH HÃNG INTEL & AMD ===
import { ComponentItem } from './cpus';

export const mainboards: ComponentItem[] = [
  // ASUS INTEL (LGA1700 & LGA1851)
  { id: 'mb-asus-h610m-k', name: 'Mainboard ASUS PRIME H610M-K D4', price: 1750000, brand: 'ASUS', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-asus-b760m-k-d4', name: 'Mainboard ASUS PRIME B760M-K D4', price: 2690000, brand: 'ASUS', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-asus-tuf-b760m-plus', name: 'Mainboard ASUS TUF GAMING B760M-PLUS WIFI D4', price: 3890000, brand: 'ASUS', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-asus-rog-b760-a-d5', name: 'Mainboard ASUS ROG STRIX B760-A GAMING WIFI D5 White', price: 5890000, brand: 'ASUS', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-asus-tuf-z790-plus', name: 'Mainboard ASUS TUF GAMING Z790-PLUS WIFI DDR5', price: 6990000, brand: 'ASUS', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-asus-rog-z790-f', name: 'Mainboard ASUS ROG STRIX Z790-F GAMING WIFI II', price: 10490000, brand: 'ASUS', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-asus-rog-z790-dark-hero', name: 'Mainboard ASUS ROG MAXIMUS Z790 DARK HERO', price: 17990000, brand: 'ASUS', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-asus-rog-z890-hero', name: 'Mainboard ASUS ROG MAXIMUS Z890 HERO (Socket LGA1851)', price: 19890000, brand: 'ASUS', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },

  // MSI INTEL
  { id: 'mb-msi-pro-h610m-e', name: 'Mainboard MSI PRO H610M-E DDR4', price: 1690000, brand: 'MSI', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-msi-b760m-bomber', name: 'Mainboard MSI B760M BOMBER DDR4', price: 2390000, brand: 'MSI', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-msi-b760-gaming-plus-wifi', name: 'Mainboard MSI B760 GAMING PLUS WIFI DDR5', price: 3990000, brand: 'MSI', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-msi-mag-b760-mortar-wifi', name: 'Mainboard MSI MAG B760M MORTAR WIFI II DDR5', price: 4690000, brand: 'MSI', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-msi-mag-z790-tomahawk', name: 'Mainboard MSI MAG Z790 TOMAHAWK WIFI DDR5', price: 7490000, brand: 'MSI', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-msi-mpg-z790-carbon', name: 'Mainboard MSI MPG Z790 CARBON WIFI DDR5', price: 11490000, brand: 'MSI', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-msi-mag-z890-tomahawk', name: 'Mainboard MSI MAG Z890 TOMAHAWK WIFI (Socket LGA1851)', price: 9290000, brand: 'MSI', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },

  // GIGABYTE INTEL
  { id: 'mb-giga-h610m-k', name: 'Mainboard GIGABYTE H610M K DDR4', price: 1720000, brand: 'GIGABYTE', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-giga-b760m-gaming-plus', name: 'Mainboard GIGABYTE B760M GAMING PLUS WIFI DDR4', price: 2990000, brand: 'GIGABYTE', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-giga-b760-aorus-elite-ax', name: 'Mainboard GIGABYTE B760 AORUS ELITE AX DDR5', price: 4790000, brand: 'GIGABYTE', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-giga-z790-aorus-elite-ax', name: 'Mainboard GIGABYTE Z790 AORUS ELITE AX DDR5', price: 6890000, brand: 'GIGABYTE', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-giga-z790-aorus-master', name: 'Mainboard GIGABYTE Z790 AORUS MASTER X DDR5', price: 14990000, brand: 'GIGABYTE', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-giga-z890-aorus-pro-ice', name: 'Mainboard GIGABYTE Z890 AORUS PRO ICE Trắng Tuyết (LGA1851)', price: 11490000, brand: 'GIGABYTE', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },

  // ASROCK INTEL
  { id: 'mb-asrock-b760m-hdv', name: 'Mainboard ASRock B760M-HDV/M.2 D4', price: 2290000, brand: 'ASRock', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-asrock-b760-pro-rs', name: 'Mainboard ASRock B760 Pro RS DDR5', price: 3690000, brand: 'ASRock', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-asrock-z790-steel-legend', name: 'Mainboard ASRock Z790 Steel Legend WiFi DDR5', price: 6990000, brand: 'ASRock', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-asrock-z790-taichi-carrara', name: 'Mainboard ASRock Z790 Taichi Carrara Vân Đá Cẩm Thạch', price: 13990000, brand: 'ASRock', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },

  // COLORFUL & BIOSTAR INTEL
  { id: 'mb-color-b760m-frozen', name: 'Mainboard Colorful CVN B760M FROZEN WIFI V20 Trắng', price: 3190000, brand: 'Colorful', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-color-iGame-z790-flow', name: 'Mainboard Colorful iGame Z790 FLOW V20', price: 6890000, brand: 'Colorful', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-biostar-b760mx2', name: 'Mainboard Biostar B760MX2-E D4', price: 1990000, brand: 'Biostar', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },

  // ASUS AMD (AM5)
  { id: 'mb-asus-prime-a620m-k', name: 'Mainboard ASUS PRIME A620M-K (AM5)', price: 2490000, brand: 'ASUS', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-asus-tuf-b650m-plus', name: 'Mainboard ASUS TUF GAMING B650M-PLUS WIFI (AM5)', price: 4890000, brand: 'ASUS', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-asus-rog-b650e-f', name: 'Mainboard ASUS ROG STRIX B650E-F GAMING WIFI (AM5)', price: 7490000, brand: 'ASUS', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-asus-tuf-x670e-plus', name: 'Mainboard ASUS TUF GAMING X670E-PLUS WIFI (AM5)', price: 8290000, brand: 'ASUS', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-asus-rog-x870e-crosshair', name: 'Mainboard ASUS ROG CROSSHAIR X870E HERO (AM5 Mới Nhất)', price: 18490000, brand: 'ASUS', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },

  // MSI AMD (AM5)
  { id: 'mb-msi-pro-a620m-e', name: 'Mainboard MSI PRO A620M-E (AM5)', price: 2190000, brand: 'MSI', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-msi-b650m-gaming-wifi', name: 'Mainboard MSI B650M GAMING PLUS WIFI (AM5)', price: 3990000, brand: 'MSI', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-msi-mag-b650-tomahawk', name: 'Mainboard MSI MAG B650 TOMAHAWK WIFI (AM5)', price: 5690000, brand: 'MSI', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-msi-mpg-x670e-carbon', name: 'Mainboard MSI MPG X670E CARBON WIFI (AM5)', price: 12490000, brand: 'MSI', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-msi-mag-x870-tomahawk', name: 'Mainboard MSI MAG X870 TOMAHAWK WIFI (AM5 Mới)', price: 8990000, brand: 'MSI', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },

  // GIGABYTE AMD (AM5)
  { id: 'mb-giga-a620m-s2h', name: 'Mainboard GIGABYTE A620M S2H (AM5)', price: 2350000, brand: 'GIGABYTE', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-giga-b650m-gaming-wifi', name: 'Mainboard GIGABYTE B650M GAMING WIFI (AM5)', price: 3390000, brand: 'GIGABYTE', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-giga-b650-aorus-elite-ax', name: 'Mainboard GIGABYTE B650 AORUS ELITE AX (AM5)', price: 5490000, brand: 'GIGABYTE', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-giga-x670-aorus-elite-ax', name: 'Mainboard GIGABYTE X670 AORUS ELITE AX (AM5)', price: 7990000, brand: 'GIGABYTE', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-giga-x870-aorus-elite-ice', name: 'Mainboard GIGABYTE X870 AORUS ELITE WIFI7 ICE Trắng (AM5)', price: 9990000, brand: 'GIGABYTE', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },

  // ASROCK AMD (AM5)
  { id: 'mb-asrock-a620m-hdv', name: 'Mainboard ASRock A620M-HDV/M.2+ (AM5)', price: 2190000, brand: 'ASRock', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-asrock-b650m-pro-rs', name: 'Mainboard ASRock B650M Pro RS WiFi (AM5)', price: 3890000, brand: 'ASRock', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-asrock-b650-steel-legend', name: 'Mainboard ASRock B650 Steel Legend WiFi (AM5)', price: 5990000, brand: 'ASRock', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' },
  { id: 'mb-asrock-x870-taichi', name: 'Mainboard ASRock X870 Taichi WiFi7 (AM5 Đẳng Cấp)', price: 13990000, brand: 'ASRock', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400' }
];

export default mainboards;
