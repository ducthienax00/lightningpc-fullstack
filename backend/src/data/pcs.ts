// === DANH SÁCH BỘ MÁY PC GAMING, ĐỒ HỌA & AI THỰC TẾ (TYPESCRIPT) ===
export interface PCData {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  category: 'PC';
  brand: string;
  cpu: string;
  vga: string;
  ram: string;
  storage: string;
  image: string;
  isSale: boolean;
  rating: number;
}

export const pcs: PCData[] = [
  {
    id: 'pc-ultra-01',
    name: 'Bộ PC Đồ Họa Intel Core Ultra 7 265K / RAM 32GB DDR5 / RTX 4070 SUPER 12GB',
    price: 53000000,
    originalPrice: 58000000,
    category: 'PC',
    brand: 'LightningPC',
    cpu: 'Intel Core Ultra 7 265K (NPU AI)',
    vga: 'RTX 4070 SUPER 12GB',
    ram: '32GB DDR5 6000MHz',
    storage: 'SSD 1TB Gen4 PCIe',
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=500',
    isSale: true,
    rating: 5.0
  },
  {
    id: 'pc-ultra-02',
    name: 'Bộ PC Đồ Họa Intel Core i7-14700F / RAM 16GB / RTX 4060 Ti 8GB / B760',
    price: 40740000,
    originalPrice: 44500000,
    category: 'PC',
    brand: 'ASUS',
    cpu: 'Intel Core i7-14700F',
    vga: 'RTX 4060 Ti 8GB',
    ram: '16GB DDR5 5600MHz',
    storage: 'SSD 1TB Gen4 NVMe',
    image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500',
    isSale: true,
    rating: 4.9
  },
  {
    id: 'pc-01',
    name: 'PC Gaming Core i3 12100F / GTX 1650 4GB / RAM 8GB / SSD 256GB',
    price: 7990000,
    originalPrice: 9500000,
    category: 'PC',
    brand: 'LightningPC',
    cpu: 'Intel Core i3 12100F',
    vga: 'GTX 1650 4GB',
    ram: '8GB DDR4',
    storage: 'SSD 256GB NVMe',
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=500',
    isSale: true,
    rating: 4.8
  },
  {
    id: 'pc-02',
    name: 'PC Gaming Core i5 12400F / RTX 3050 6GB / RAM 16GB / SSD 512GB',
    price: 12490000,
    originalPrice: 14500000,
    category: 'PC',
    brand: 'LightningPC',
    cpu: 'Intel Core i5 12400F',
    vga: 'RTX 3050 6GB',
    ram: '16GB DDR4',
    storage: 'SSD 512GB NVMe',
    image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500',
    isSale: true,
    rating: 4.9
  },
  {
    id: 'pc-03',
    name: 'PC Gaming Core i5 13400F / RTX 4060 8GB / RAM 16GB / SSD 512GB',
    price: 18990000,
    originalPrice: 21990000,
    category: 'PC',
    brand: 'LightningPC',
    cpu: 'Intel Core i5 13400F',
    vga: 'RTX 4060 8GB',
    ram: '16GB DDR4',
    storage: 'SSD 512GB NVMe',
    image: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=500',
    isSale: true,
    rating: 5.0
  },
  {
    id: 'pc-04',
    name: 'PC Gaming White Core i5 14600K / RTX 4060 Ti White / RAM 32GB DDR5',
    price: 28990000,
    originalPrice: 32000000,
    category: 'PC',
    brand: 'MSI',
    cpu: 'Intel Core i5 14600K',
    vga: 'RTX 4060 Ti 8GB White',
    ram: '32GB DDR5 6000MHz',
    storage: 'SSD 1TB Gen4',
    image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=500',
    isSale: false,
    rating: 4.9
  },
  {
    id: 'pc-05',
    name: 'PC Đồ Họa Core i7 14700K / RTX 4070 SUPER 12GB / RAM 32GB DDR5',
    price: 38990000,
    originalPrice: 42500000,
    category: 'PC',
    brand: 'LightningPC',
    cpu: 'Intel Core i7 14700K',
    vga: 'RTX 4070 SUPER 12GB',
    ram: '32GB DDR5',
    storage: 'SSD 1TB Gen4 NVMe',
    image: 'https://images.unsplash.com/photo-1547394765-185e131e1414?w=500',
    isSale: false,
    rating: 5.0
  },
  {
    id: 'pc-06',
    name: 'PC Flagship Core i9 14900K / RTX 4090 24GB / RAM 64GB DDR5 / Tản AIO 360 LCD',
    price: 89990000,
    originalPrice: 99990000,
    category: 'PC',
    brand: 'ASUS ROG',
    cpu: 'Intel Core i9 14900K',
    vga: 'RTX 4090 24GB',
    ram: '64GB DDR5',
    storage: 'SSD 2TB Gen4',
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500',
    isSale: true,
    rating: 5.0
  },
  {
    id: 'pc-07',
    name: 'PC Gaming AMD Ryzen 5 5600 / RX 6600 8GB / RAM 16GB',
    price: 11990000,
    originalPrice: 13500000,
    category: 'PC',
    brand: 'GIGABYTE',
    cpu: 'AMD Ryzen 5 5600',
    vga: 'Radeon RX 6600 8GB',
    ram: '16GB DDR4',
    storage: 'SSD 512GB NVMe',
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=500',
    isSale: true,
    rating: 4.7
  },
  {
    id: 'pc-08',
    name: 'PC Gaming AMD Ryzen 7 7800X3D / RTX 4070 Ti SUPER / RAM 32GB DDR5',
    price: 45900000,
    originalPrice: 49900000,
    category: 'PC',
    brand: 'LightningPC',
    cpu: 'AMD Ryzen 7 7800X3D',
    vga: 'RTX 4070 Ti SUPER 16GB',
    ram: '32GB DDR5',
    storage: 'SSD 1TB Gen4',
    image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500',
    isSale: false,
    rating: 5.0
  },
  {
    id: 'pc-ai-01',
    name: 'PC AI Trí Tuệ Nhân Tạo & Deep Learning Dual RTX 4090 48GB VRAM / AMD Ryzen 9 7950X',
    price: 165000000,
    originalPrice: 179000000,
    category: 'PC',
    brand: 'LightningPC',
    cpu: 'AMD Ryzen 9 7950X',
    vga: '2x NVIDIA RTX 4090 24GB',
    ram: '128GB DDR5 ECC',
    storage: 'SSD 4TB Gen5 NVMe',
    image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=500',
    isSale: false,
    rating: 5.0
  },
  {
    id: 'pc-mini-01',
    name: 'Mini PC ASUS NUC 14 Pro / Core Ultra 5 125H / 16GB DDR5 / 512GB SSD Siêu Nhỏ Gọn',
    price: 14500000,
    originalPrice: 16200000,
    category: 'PC',
    brand: 'ASUS',
    cpu: 'Intel Core Ultra 5 125H',
    vga: 'Intel Arc Graphics',
    ram: '16GB DDR5',
    storage: '512GB PCIe SSD',
    image: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=500',
    isSale: true,
    rating: 4.8
  },
  {
    id: 'pc-mini-02',
    name: 'Mini PC Minisforum EliteMini UM780 XTX (Ryzen 7 7840HS / 32GB DDR5 / 1TB SSD / OCuLink)',
    price: 16990000,
    originalPrice: 18990000,
    category: 'PC',
    brand: 'Minisforum',
    cpu: 'AMD Ryzen 7 7840HS',
    vga: 'Radeon 780M (Hỗ trợ eGPU OCuLink)',
    ram: '32GB DDR5 5600MHz',
    storage: 'SSD 1TB Gen4 NVMe',
    image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500',
    isSale: true,
    rating: 4.9
  },
  {
    id: 'pc-mini-03',
    name: 'Mini PC Beelink SER8 Gaming Nhỏ Gọn (AMD Ryzen 7 8845HS / 32GB DDR5 / 1TB NVMe)',
    price: 17800000,
    originalPrice: 19500000,
    category: 'PC',
    brand: 'Beelink',
    cpu: 'AMD Ryzen 7 8845HS',
    vga: 'AMD Radeon 780M Graphics',
    ram: '32GB DDR5 Dual Channel',
    storage: 'SSD 1TB M.2 PCIe',
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=500',
    isSale: false,
    rating: 4.8
  },
  {
    id: 'pc-ai-02',
    name: 'PC AI Deep Learning & LLM Core Ultra 9 285K / RTX 4080 SUPER 16GB / 64GB DDR5',
    price: 78900000,
    originalPrice: 84900000,
    category: 'PC',
    brand: 'LightningPC',
    cpu: 'Intel Core Ultra 9 285K NPU AI',
    vga: 'RTX 4080 SUPER 16GB VRAM',
    ram: '64GB DDR5 6400MHz',
    storage: 'SSD 2TB Gen5 PCIe',
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500',
    isSale: true,
    rating: 5.0
  },
  {
    id: 'pc-server-01',
    name: 'PC Server Máy Ảo Hóa & Render Workstation Dual Intel Xeon E5-2696v4 / 128GB ECC RAM',
    price: 36900000,
    originalPrice: 41000000,
    category: 'PC',
    brand: 'LightningPC',
    cpu: '2x Intel Xeon E5-2696v4 (44 Nhân 88 Luồng)',
    vga: 'NVIDIA Quadro RTX 4000 8GB',
    ram: '128GB DDR4 ECC Registered',
    storage: 'SSD 1TB Enterprise + 4TB HDD NAS',
    image: 'https://images.unsplash.com/photo-1547394765-185e131e1414?w=500',
    isSale: false,
    rating: 4.9
  },
  {
    id: 'pc-server-02',
    name: 'Máy Chủ Server AI Doanh Nghiệp Dual AMD EPYC 7763 128 Nhân / 256GB ECC RAM / NVMe U.2',
    price: 185000000,
    originalPrice: 199000000,
    category: 'PC',
    brand: 'ASUS',
    cpu: '2x AMD EPYC 7763 (128 Nhân 256 Luồng)',
    vga: '2x NVIDIA RTX A6000 48GB',
    ram: '256GB DDR4 ECC Server',
    storage: '8TB Enterprise NVMe U.2',
    image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=500',
    isSale: true,
    rating: 5.0
  }
];

export default pcs;
