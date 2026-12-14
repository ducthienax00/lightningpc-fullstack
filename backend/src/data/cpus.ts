// === DANH SÁCH BỘ VI XỬ LÝ (CPU) - INTEL & AMD CHÍNH HÃNG ===
export interface ComponentItem {
  id: string;
  name: string;
  price: number;
  brand: string;
  image: string;
}

export const cpus: ComponentItem[] = [
  // --- INTEL GEN 12 (LGA1700) ---
  { id: 'cpu-i3-12100f', name: 'CPU Intel Core i3-12100F (3.3GHz Turbo 4.3GHz, 4 Nhân 8 Luồng)', price: 2090000, brand: 'Intel', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },
  { id: 'cpu-i3-12100', name: 'CPU Intel Core i3-12100 (3.3GHz Turbo 4.3GHz, 4 Nhân 8 Luồng, Tích hợp UHD 730)', price: 2790000, brand: 'Intel', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },
  { id: 'cpu-i5-12400f', name: 'CPU Intel Core i5-12400F (2.5GHz Turbo 4.4GHz, 6 Nhân 12 Luồng)', price: 2790000, brand: 'Intel', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },
  { id: 'cpu-i5-12400', name: 'CPU Intel Core i5-12400 (2.5GHz Turbo 4.4GHz, 6 Nhân 12 Luồng, Tích hợp UHD 730)', price: 3490000, brand: 'Intel', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },
  { id: 'cpu-i5-12600k', name: 'CPU Intel Core i5-12600K (3.7GHz Turbo 4.9GHz, 10 Nhân 16 Luồng)', price: 4990000, brand: 'Intel', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },
  { id: 'cpu-i7-12700k', name: 'CPU Intel Core i7-12700K (3.6GHz Turbo 5.0GHz, 12 Nhân 20 Luồng)', price: 6990000, brand: 'Intel', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },
  { id: 'cpu-i9-12900k', name: 'CPU Intel Core i9-12900K (3.2GHz Turbo 5.2GHz, 16 Nhân 24 Luồng)', price: 9490000, brand: 'Intel', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },

  // --- INTEL GEN 13 (LGA1700) ---
  { id: 'cpu-i3-13100f', name: 'CPU Intel Core i3-13100F (3.4GHz Turbo 4.5GHz, 4 Nhân 8 Luồng)', price: 2390000, brand: 'Intel', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },
  { id: 'cpu-i5-13400f', name: 'CPU Intel Core i5-13400F (2.5GHz Turbo 4.6GHz, 10 Nhân 16 Luồng)', price: 4690000, brand: 'Intel', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },
  { id: 'cpu-i5-13500', name: 'CPU Intel Core i5-13500 (2.5GHz Turbo 4.8GHz, 14 Nhân 20 Luồng)', price: 5890000, brand: 'Intel', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },
  { id: 'cpu-i5-13600k', name: 'CPU Intel Core i5-13600K (3.5GHz Turbo 5.1GHz, 14 Nhân 20 Luồng)', price: 7390000, brand: 'Intel', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },
  { id: 'cpu-i7-13700k', name: 'CPU Intel Core i7-13700K (3.4GHz Turbo 5.4GHz, 16 Nhân 24 Luồng)', price: 9790000, brand: 'Intel', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },
  { id: 'cpu-i9-13900k', name: 'CPU Intel Core i9-13900K (3.0GHz Turbo 5.8GHz, 24 Nhân 32 Luồng)', price: 13990000, brand: 'Intel', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },

  // --- INTEL GEN 14 (LGA1700) ---
  { id: 'cpu-i3-14100f', name: 'CPU Intel Core i3-14100F (3.5GHz Turbo 4.7GHz, 4 Nhân 8 Luồng)', price: 2690000, brand: 'Intel', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },
  { id: 'cpu-i5-14400f', name: 'CPU Intel Core i5-14400F (2.5GHz Turbo 4.7GHz, 10 Nhân 16 Luồng)', price: 4990000, brand: 'Intel', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },
  { id: 'cpu-i5-14600k', name: 'CPU Intel Core i5-14600K (3.5GHz Turbo 5.3GHz, 14 Nhân 20 Luồng)', price: 7890000, brand: 'Intel', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },
  { id: 'cpu-i7-14700k', name: 'CPU Intel Core i7-14700K (3.4GHz Turbo 5.6GHz, 20 Nhân 28 Luồng)', price: 10990000, brand: 'Intel', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },
  { id: 'cpu-i7-14700f', name: 'CPU Intel Core i7-14700F (2.1GHz Turbo 5.4GHz, 20 Nhân 28 Luồng)', price: 9890000, brand: 'Intel', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },
  { id: 'cpu-i9-14900k', name: 'CPU Intel Core i9-14900K (3.2GHz Turbo 6.0GHz, 24 Nhân 32 Luồng)', price: 15490000, brand: 'Intel', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },
  { id: 'cpu-i9-14900ks', name: 'CPU Intel Core i9-14900KS Special Edition (Turbo 6.2GHz, Đỉnh cao ép xung)', price: 17990000, brand: 'Intel', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },

  // --- INTEL CORE ULTRA (LGA1851) ---
  { id: 'cpu-ultra-5-245k', name: 'CPU Intel Core Ultra 5 245K (Arrow Lake, 14 Nhân 14 Luồng, NPU AI)', price: 8290000, brand: 'Intel', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },
  { id: 'cpu-ultra-7-265k', name: 'CPU Intel Core Ultra 7 265K (Arrow Lake, 20 Nhân 20 Luồng, NPU AI)', price: 11290000, brand: 'Intel', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },
  { id: 'cpu-ultra-9-285k', name: 'CPU Intel Core Ultra 9 285K (Arrow Lake, 24 Nhân 24 Luồng, Turbo 5.7GHz, AI)', price: 16990000, brand: 'Intel', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },

  // --- AMD RYZEN 7000 SERIES (AM5) ---
  { id: 'cpu-r5-7500f', name: 'CPU AMD Ryzen 5 7500F (3.7GHz Turbo 5.0GHz, 6 Nhân 12 Luồng, Socket AM5)', price: 3890000, brand: 'AMD', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },
  { id: 'cpu-r5-7600', name: 'CPU AMD Ryzen 5 7600 (3.8GHz Turbo 5.1GHz, 6 Nhân 12 Luồng, Tích hợp Radeon)', price: 4790000, brand: 'AMD', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },
  { id: 'cpu-r5-7600x', name: 'CPU AMD Ryzen 5 7600X (4.7GHz Turbo 5.3GHz, 6 Nhân 12 Luồng, Socket AM5)', price: 5490000, brand: 'AMD', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },
  { id: 'cpu-r7-7700x', name: 'CPU AMD Ryzen 7 7700X (4.5GHz Turbo 5.4GHz, 8 Nhân 16 Luồng, Socket AM5)', price: 7990000, brand: 'AMD', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },
  { id: 'cpu-r7-7800x3d', name: 'CPU AMD Ryzen 7 7800X3D (4.2GHz Turbo 5.0GHz, 8 Nhân 16 Luồng, V-Cache King)', price: 10890000, brand: 'AMD', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },
  { id: 'cpu-r9-7900x', name: 'CPU AMD Ryzen 9 7900X (4.7GHz Turbo 5.6GHz, 12 Nhân 24 Luồng, Socket AM5)', price: 10490000, brand: 'AMD', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },
  { id: 'cpu-r9-7950x', name: 'CPU AMD Ryzen 9 7950X (4.5GHz Turbo 5.7GHz, 16 Nhân 32 Luồng, Đồ họa khủng)', price: 13990000, brand: 'AMD', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },
  { id: 'cpu-r9-7950x3d', name: 'CPU AMD Ryzen 9 7950X3D (4.2GHz Turbo 5.7GHz, 144MB V-Cache, Gaming & Render)', price: 16890000, brand: 'AMD', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },

  // --- AMD RYZEN 9000 SERIES (AM5 ZEN 5) ---
  { id: 'cpu-r5-9600x', name: 'CPU AMD Ryzen 5 9600X (3.9GHz Turbo 5.4GHz, 6 Nhân 12 Luồng, Zen 5 Siêu Mát)', price: 6890000, brand: 'AMD', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },
  { id: 'cpu-r7-9700x', name: 'CPU AMD Ryzen 7 9700X (3.8GHz Turbo 5.5GHz, 8 Nhân 16 Luồng, Zen 5 Đỉnh Cao)', price: 9890000, brand: 'AMD', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },
  { id: 'cpu-r7-9800x3d', name: 'CPU AMD Ryzen 7 9800X3D (4.7GHz Turbo 5.2GHz, 3D V-Cache Thế Hệ 2 Vô Đối)', price: 13490000, brand: 'AMD', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },
  { id: 'cpu-r9-9900x', name: 'CPU AMD Ryzen 9 9900X (4.4GHz Turbo 5.6GHz, 12 Nhân 24 Luồng, Zen 5)', price: 12490000, brand: 'AMD', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' },
  { id: 'cpu-r9-9950x', name: 'CPU AMD Ryzen 9 9950X (4.3GHz Turbo 5.7GHz, 16 Nhân 32 Luồng, Flagship Zen 5)', price: 17990000, brand: 'AMD', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400' }
];

export default cpus;
