// === DANH SÁCH MẪU LAPTOP GAMING & VĂN PHÒNG (TYPESCRIPT) ===
export interface LaptopData {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  category: 'Laptop';
  brand: string;
  cpu: string;
  vga: string;
  ram: string;
  storage: string;
  screen: string;
  image: string;
  isSale: boolean;
  rating: number;
}

export const laptops: LaptopData[] = [
  {
    id: 'lt-01',
    name: 'Laptop Gaming ASUS TUF Gaming A15 FA506NC R5 7535HS / RTX 3050 / 16GB / 512GB / 144Hz',
    price: 17490000,
    originalPrice: 19990000,
    category: 'Laptop',
    brand: 'ASUS',
    cpu: 'AMD Ryzen 5 7535HS',
    vga: 'RTX 3050 4GB',
    ram: '16GB DDR5',
    storage: 'SSD 512GB NVMe',
    screen: '15.6 inch FHD 144Hz',
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500',
    isSale: true,
    rating: 4.8
  },
  {
    id: 'lt-02',
    name: 'Laptop Gaming ASUS ROG Strix G16 G614JVR Core i9 14900HX / RTX 4080 / 32GB / 1TB / 240Hz',
    price: 64990000,
    originalPrice: 69990000,
    category: 'Laptop',
    brand: 'ASUS',
    cpu: 'Intel Core i9 14900HX',
    vga: 'RTX 4080 12GB',
    ram: '32GB DDR5',
    storage: 'SSD 1TB Gen4',
    screen: '16 inch 2.5K 240Hz ROG Nebula',
    image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500',
    isSale: true,
    rating: 5.0
  },
  {
    id: 'lt-03',
    name: 'Laptop Gaming Acer Nitro 5 Tiger AN515 Core i5 12500H / RTX 3050 / 16GB / 512GB',
    price: 16990000,
    originalPrice: 19500000,
    category: 'Laptop',
    brand: 'Acer',
    cpu: 'Intel Core i5 12500H',
    vga: 'RTX 3050 4GB',
    ram: '16GB DDR4',
    storage: 'SSD 512GB NVMe',
    screen: '15.6 inch FHD 144Hz',
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500',
    isSale: true,
    rating: 4.7
  },
  {
    id: 'lt-04',
    name: 'Laptop Gaming Lenovo Legion Pro 5 16IRX9 Core i7 14650HX / RTX 4060 / 32GB / 1TB / 165Hz',
    price: 38990000,
    originalPrice: 42990000,
    category: 'Laptop',
    brand: 'Lenovo',
    cpu: 'Intel Core i7 14650HX',
    vga: 'RTX 4060 8GB',
    ram: '32GB DDR5',
    storage: 'SSD 1TB Gen4',
    screen: '16 inch WQXGA 165Hz 500 nits',
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500',
    isSale: false,
    rating: 4.9
  },
  {
    id: 'lt-05',
    name: 'Laptop Gaming MSI Katana 15 B13VFK Core i7 13620H / RTX 4060 / 16GB / 1TB',
    price: 27490000,
    originalPrice: 30990000,
    category: 'Laptop',
    brand: 'MSI',
    cpu: 'Intel Core i7 13620H',
    vga: 'RTX 4060 8GB',
    ram: '16GB DDR5',
    storage: 'SSD 1TB NVMe',
    screen: '15.6 inch FHD 144Hz IPS',
    image: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=500',
    isSale: true,
    rating: 4.8
  },
  {
    id: 'lt-06',
    name: 'Laptop Dell XPS 16 9640 Core Ultra 7 155H / RTX 4070 / 32GB / 1TB / OLED 4K Touch',
    price: 72990000,
    originalPrice: 79990000,
    category: 'Laptop',
    brand: 'Dell',
    cpu: 'Intel Core Ultra 7 155H',
    vga: 'RTX 4070 8GB',
    ram: '32GB LPDDR5x',
    storage: 'SSD 1TB Gen4',
    screen: '16.3 inch 4K+ OLED Touch',
    image: 'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500',
    isSale: false,
    rating: 5.0
  }
];

export default laptops;
