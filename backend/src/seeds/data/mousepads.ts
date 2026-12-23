import { buildCatalogItem } from './helpers';

interface MousepadDef {
  sku: string;
  name: string;
  brand: string;
  series: string;
  model: string;
  padType: 'speed' | 'control' | 'hybrid' | 'hard' | 'soft' | 'desk_mat';
  price: number;
  widthMm: number;
  heightMm: number;
  thicknessMm: number;
  surfaceMaterial: string;
  stitchedEdges: boolean;
  rgb: boolean;
  waterproof: boolean;
}

const RAW_MOUSEPADS: MousepadDef[] = [
  // RAZER (7)
  { sku: 'PAD-RAZ-GOLIATH-M', name: 'Lót chuột Razer Goliathus Mobile Stealth Edition', brand: 'Razer', series: 'Goliathus', model: 'RZ02-01820500', price: 290000, padType: 'speed', widthMm: 270, heightMm: 215, thicknessMm: 1.5, surfaceMaterial: 'Vải dệt siêu mịn', stitchedEdges: false, rgb: false, waterproof: false },
  { sku: 'PAD-RAZ-GIGANTUS-M', name: 'Lót chuột Razer Gigantus V2 Medium', brand: 'Razer', series: 'Gigantus V2', model: 'RZ02-03330200', price: 320000, padType: 'control', widthMm: 360, heightMm: 275, thicknessMm: 3, surfaceMaterial: 'Vải Micro-Weave', stitchedEdges: false, rgb: false, waterproof: false },
  { sku: 'PAD-RAZ-GIGANTUS-L', name: 'Lót chuột Razer Gigantus V2 Large', brand: 'Razer', series: 'Gigantus V2', model: 'RZ02-03330300', price: 450000, padType: 'control', widthMm: 450, heightMm: 400, thicknessMm: 3, surfaceMaterial: 'Vải Micro-Weave', stitchedEdges: false, rgb: false, waterproof: false },
  { sku: 'PAD-RAZ-GIGANTUS-XXL', name: 'Lót chuột Razer Gigantus V2 XXL (940x410mm)', brand: 'Razer', series: 'Gigantus V2', model: 'RZ02-03330400', price: 790000, padType: 'desk_mat', widthMm: 940, heightMm: 410, thicknessMm: 4, surfaceMaterial: 'Vải Micro-Weave', stitchedEdges: false, rgb: false, waterproof: false },
  { sku: 'PAD-RAZ-STRIDER-L', name: 'Lót chuột Razer Strider Large Hybrid', brand: 'Razer', series: 'Strider', model: 'RZ02-03810100', price: 790000, padType: 'hybrid', widthMm: 450, heightMm: 400, thicknessMm: 3, surfaceMaterial: 'Vải Polyester cứng chống thấm', stitchedEdges: true, rgb: false, waterproof: true },
  { sku: 'PAD-RAZ-FIREFLY-V2', name: 'Lót chuột RGB Razer Firefly V2 Pro', brand: 'Razer', series: 'Firefly', model: 'RZ02-04920100', price: 2490000, padType: 'hard', widthMm: 360, heightMm: 278, thicknessMm: 4.5, surfaceMaterial: 'Nhựa Micro-Textured Hard', stitchedEdges: false, rgb: true, waterproof: true },
  { sku: 'PAD-RAZ-ATLAS', name: 'Lót chuột Kính Cường Lực Razer Atlas Black', brand: 'Razer', series: 'Atlas', model: 'RZ02-04890100', price: 2490000, padType: 'hard', widthMm: 450, heightMm: 400, thicknessMm: 5, surfaceMaterial: 'Kính cường lực phủ Oleophobic', stitchedEdges: false, rgb: false, waterproof: true },

  // LOGITECH (6)
  { sku: 'PAD-LOG-G240', name: 'Lót chuột Gaming Logitech G240 Cloth', brand: 'Logitech', series: 'G240', model: '943-000786', price: 390000, padType: 'control', widthMm: 340, heightMm: 280, thicknessMm: 1, surfaceMaterial: 'Vải ma sát trung bình', stitchedEdges: false, rgb: false, waterproof: false },
  { sku: 'PAD-LOG-G440', name: 'Lót chuột Mặt Cứng Logitech G440 Hard', brand: 'Logitech', series: 'G440', model: '943-000790', price: 590000, padType: 'hard', widthMm: 340, heightMm: 280, thicknessMm: 3, surfaceMaterial: 'Polyethylene cứng', stitchedEdges: false, rgb: false, waterproof: true },
  { sku: 'PAD-LOG-G640', name: 'Lót chuột Gaming Logitech G640 Large Cloth', brand: 'Logitech', series: 'G640', model: '943-000777', price: 690000, padType: 'control', widthMm: 460, heightMm: 400, thicknessMm: 3, surfaceMaterial: 'Vải mịn đồng nhất', stitchedEdges: false, rgb: false, waterproof: false },
  { sku: 'PAD-LOG-G740', name: 'Lót chuột Gaming Logitech G740 Thick Cloth (5mm)', brand: 'Logitech', series: 'G740', model: '943-000800', price: 790000, padType: 'soft', widthMm: 460, heightMm: 400, thicknessMm: 5, surfaceMaterial: 'Vải dày 5mm êm tay', stitchedEdges: false, rgb: false, waterproof: false },
  { sku: 'PAD-LOG-G840', name: 'Lót chuột Cỡ Lớn Logitech G840 XL (900x400mm)', brand: 'Logitech', series: 'G840', model: '943-000778', price: 990000, padType: 'desk_mat', widthMm: 900, heightMm: 400, thicknessMm: 3, surfaceMaterial: 'Vải hiệu năng cao', stitchedEdges: false, rgb: false, waterproof: false },
  { sku: 'PAD-LOG-DESKMAT', name: 'Tấm Lót Bàn Văn Phòng Logitech Desk Mat Studio Series', brand: 'Logitech', series: 'Studio Series', model: '956-000050', price: 450000, padType: 'desk_mat', widthMm: 700, heightMm: 300, thicknessMm: 2, surfaceMaterial: 'Vải tái chế chống tràn', stitchedEdges: true, rgb: false, waterproof: true },

  // STEELSERIES (6)
  { sku: 'PAD-STL-QCK-M', name: 'Lót chuột SteelSeries QcK Medium', brand: 'SteelSeries', series: 'QcK', model: '63004', price: 290000, padType: 'control', widthMm: 320, heightMm: 270, thicknessMm: 2, surfaceMaterial: 'Vải Micro-Woven QcK', stitchedEdges: false, rgb: false, waterproof: false },
  { sku: 'PAD-STL-QCK-L', name: 'Lót chuột SteelSeries QcK Large', brand: 'SteelSeries', series: 'QcK', model: '63003', price: 450000, padType: 'control', widthMm: 450, heightMm: 400, thicknessMm: 2, surfaceMaterial: 'Vải Micro-Woven QcK', stitchedEdges: false, rgb: false, waterproof: false },
  { sku: 'PAD-STL-QCK-HV-L', name: 'Lót chuột SteelSeries QcK Heavy Large (6mm)', brand: 'SteelSeries', series: 'QcK Heavy', model: '63008', price: 790000, padType: 'control', widthMm: 450, heightMm: 400, thicknessMm: 6, surfaceMaterial: 'Vải Micro-Woven dày 6mm', stitchedEdges: false, rgb: false, waterproof: false },
  { sku: 'PAD-STL-QCK-HV-XXL', name: 'Lót chuột SteelSeries QcK Heavy XXL (900x400mm)', brand: 'SteelSeries', series: 'QcK Heavy', model: '67500', price: 1190000, padType: 'desk_mat', widthMm: 900, heightMm: 400, thicknessMm: 4, surfaceMaterial: 'Vải Micro-Woven QcK', stitchedEdges: false, rgb: false, waterproof: false },
  { sku: 'PAD-STL-QCK-EDGE-XL', name: 'Lót chuột SteelSeries QcK Edge XL (Bo viền)', brand: 'SteelSeries', series: 'QcK Edge', model: '63824', price: 690000, padType: 'desk_mat', widthMm: 900, heightMm: 300, thicknessMm: 2, surfaceMaterial: 'Vải Micro-Woven QcK', stitchedEdges: true, rgb: false, waterproof: false },
  { sku: 'PAD-STL-QCK-PRISM-XL', name: 'Lót chuột RGB SteelSeries QcK Prism Cloth XL', brand: 'SteelSeries', series: 'QcK Prism', model: '63826', price: 1490000, padType: 'desk_mat', widthMm: 900, heightMm: 300, thicknessMm: 4, surfaceMaterial: 'Vải Micro-Woven RGB 2 vùng', stitchedEdges: true, rgb: true, waterproof: false },

  // ZOWIE, CORSAIR, HYPERX, ASUS ROG, PULSAR (26 models)
  { sku: 'PAD-ZOW-GSR2', name: 'Lót chuột Esports ZOWIE G-SR II Control', brand: 'Zowie', series: 'G-SR', model: 'G-SR-II', price: 890000, padType: 'control', widthMm: 470, heightMm: 390, thicknessMm: 3.5, surfaceMaterial: 'Vải Control chống ẩm', stitchedEdges: true, rgb: false, waterproof: false },
  { sku: 'PAD-ZOW-GSR-SE', name: 'Lót chuột Esports ZOWIE G-SR-SE Rouge II', brand: 'Zowie', series: 'G-SR-SE', model: 'G-SR-SE-ROUGE2', price: 990000, padType: 'hybrid', widthMm: 470, heightMm: 390, thicknessMm: 3.5, surfaceMaterial: 'Vải mịn cân bằng tốc độ/kiểm soát', stitchedEdges: false, rgb: false, waterproof: false },
  { sku: 'PAD-ZOW-PTF-X', name: 'Lót chuột Esports ZOWIE PTF-X Speed', brand: 'Zowie', series: 'PTF-X', model: 'PTF-X', price: 790000, padType: 'speed', widthMm: 345, heightMm: 305, thicknessMm: 3.5, surfaceMaterial: 'Vải lai cứng Speed', stitchedEdges: true, rgb: false, waterproof: true },
  { sku: 'PAD-ZOW-GTF-X', name: 'Lót chuột Esports ZOWIE GTF-X Speed Large', brand: 'Zowie', series: 'GTF-X', model: 'GTF-X', price: 950000, padType: 'speed', widthMm: 470, heightMm: 390, thicknessMm: 3.5, surfaceMaterial: 'Vải lai cứng Speed', stitchedEdges: true, rgb: false, waterproof: true },
  { sku: 'PAD-ZOW-HSR-SE', name: 'Lót chuột Esports ZOWIE H-SR-SE Gris (500x500mm)', brand: 'Zowie', series: 'H-SR-SE', model: 'H-SR-SE-GRIS', price: 1190000, padType: 'hybrid', widthMm: 500, heightMm: 500, thicknessMm: 3.5, surfaceMaterial: 'Vải mịn cỡ vuông', stitchedEdges: false, rgb: false, waterproof: false },
  { sku: 'PAD-CRS-MM300-PRO', name: 'Lót chuột Corsair MM300 PRO Extended (930x300mm)', brand: 'Corsair', series: 'MM300 PRO', model: 'CH-9413641-WW', price: 790000, padType: 'desk_mat', widthMm: 930, heightMm: 300, thicknessMm: 3, surfaceMaterial: 'Vải chống tràn nước', stitchedEdges: true, rgb: false, waterproof: true },
  { sku: 'PAD-CRS-MM350-PRO', name: 'Lót chuột Corsair MM350 PRO Extended XL (930x400mm)', brand: 'Corsair', series: 'MM350 PRO', model: 'CH-9413771-WW', price: 990000, padType: 'desk_mat', widthMm: 930, heightMm: 400, thicknessMm: 4, surfaceMaterial: 'Vải Micro-Weave chống tràn', stitchedEdges: true, rgb: false, waterproof: true },
  { sku: 'PAD-CRS-MM700-RGB', name: 'Lót chuột RGB Corsair MM700 RGB Extended (930x400mm)', brand: 'Corsair', series: 'MM700', model: 'CH-9417070-WW', price: 1490000, padType: 'desk_mat', widthMm: 930, heightMm: 400, thicknessMm: 4, surfaceMaterial: 'Vải dệt + Viền RGB 3 vùng', stitchedEdges: true, rgb: true, waterproof: false },
  { sku: 'PAD-CRS-MM200-PRO', name: 'Lót chuột Corsair MM200 PRO Heavy XL', brand: 'Corsair', series: 'MM200 PRO', model: 'CH-9412660-WW', price: 690000, padType: 'soft', widthMm: 450, heightMm: 400, thicknessMm: 6, surfaceMaterial: 'Vải dày 6mm chống tràn', stitchedEdges: false, rgb: false, waterproof: true },
  { sku: 'PAD-HPX-FURY-S-M', name: 'Lót chuột HyperX Fury S Pro Speed Edition M', brand: 'HyperX', series: 'Fury S', model: '4P5P9AA', price: 350000, padType: 'speed', widthMm: 360, heightMm: 300, thicknessMm: 3, surfaceMaterial: 'Vải dệt mịn', stitchedEdges: true, rgb: false, waterproof: false },
  { sku: 'PAD-HPX-FURY-S-L', name: 'Lót chuột HyperX Fury S Pro L', brand: 'HyperX', series: 'Fury S', model: '4P5Q0AA', price: 490000, padType: 'control', widthMm: 450, heightMm: 400, thicknessMm: 4, surfaceMaterial: 'Vải dệt mật độ cao', stitchedEdges: true, rgb: false, waterproof: false },
  { sku: 'PAD-HPX-PULSE-MAT-L', name: 'Lót chuột HyperX Pulsefire Mat Large', brand: 'HyperX', series: 'Pulsefire Mat', model: '4Z7X4AA', price: 450000, padType: 'control', widthMm: 450, heightMm: 400, thicknessMm: 3, surfaceMaterial: 'Vải dệt mịn bền bỉ', stitchedEdges: true, rgb: false, waterproof: false },
  { sku: 'PAD-HPX-PULSE-MAT-XL', name: 'Lót chuột HyperX Pulsefire Mat XL (900x420mm)', brand: 'HyperX', series: 'Pulsefire Mat', model: '4Z7X5AA', price: 690000, padType: 'desk_mat', widthMm: 900, heightMm: 420, thicknessMm: 3, surfaceMaterial: 'Vải dệt mịn bền bỉ', stitchedEdges: true, rgb: false, waterproof: false },
  { sku: 'PAD-HPX-PULSE-MAT-RGB', name: 'Lót chuột RGB HyperX Pulsefire Mat RGB XL', brand: 'HyperX', series: 'Pulsefire Mat', model: '4S7T2AA', price: 1190000, padType: 'desk_mat', widthMm: 900, heightMm: 420, thicknessMm: 4, surfaceMaterial: 'Vải dệt mịn + RGB 2 vùng', stitchedEdges: true, rgb: true, waterproof: false },
  { sku: 'PAD-ASU-SHEATH-BLK', name: 'Lót chuột Cỡ Lớn ASUS ROG Sheath Black (900x440mm)', brand: 'ASUS', series: 'ROG Sheath', model: 'NC01-ROG-SHEATH', price: 790000, padType: 'desk_mat', widthMm: 900, heightMm: 440, thicknessMm: 3, surfaceMaterial: 'Vải mịn tối ưu tracking', stitchedEdges: true, rgb: false, waterproof: false },
  { sku: 'PAD-ASU-SCABBARD2', name: 'Lót chuột ASUS ROG Scabbard II Extended (900x400mm)', brand: 'ASUS', series: 'ROG Scabbard II', model: 'NC06-SCABBARD-II', price: 990000, padType: 'desk_mat', widthMm: 900, heightMm: 400, thicknessMm: 3, surfaceMaterial: 'Vải Cordura phủ Nano chống nước', stitchedEdges: true, rgb: false, waterproof: true },
  { sku: 'PAD-ASU-HONE-ACE-XL', name: 'Lót chuột Esports ASUS ROG Hone Ace Aim Lab Edition', brand: 'ASUS', series: 'ROG Hone Ace', model: 'NC10-HONE-ACE', price: 790000, padType: 'hybrid', widthMm: 508, heightMm: 420, thicknessMm: 3, surfaceMaterial: 'Vải Hybrid phủ Nano', stitchedEdges: true, rgb: false, waterproof: true },
  { sku: 'PAD-ASU-HONE-ACE-XXL', name: 'Lót chuột Cỡ Lớn ASUS ROG Hone Ace XXL', brand: 'ASUS', series: 'ROG Hone Ace', model: 'NC10-HONE-ACE-XXL', price: 1190000, padType: 'desk_mat', widthMm: 900, heightMm: 400, thicknessMm: 3, surfaceMaterial: 'Vải Hybrid phủ Nano', stitchedEdges: true, rgb: false, waterproof: true },
  { sku: 'PAD-ASU-MOONSTONE-L', name: 'Lót chuột Kính Cường Lực ASUS ROG Moonstone Ace L', brand: 'ASUS', series: 'ROG Moonstone', model: 'NC17-MOONSTONE', price: 2490000, padType: 'hard', widthMm: 500, heightMm: 400, thicknessMm: 4, surfaceMaterial: 'Kính cường lực 9H siêu mượt', stitchedEdges: false, rgb: false, waterproof: true },
  { sku: 'PAD-PLS-PARACONTROL-XL', name: 'Lót chuột Pulsar ParaControl V2 XL', brand: 'Pulsar', series: 'ParaControl V2', model: 'PMP12XLB', price: 590000, padType: 'control', widthMm: 490, heightMm: 420, thicknessMm: 4, surfaceMaterial: 'Vải dệt Control viền thấp', stitchedEdges: true, rgb: false, waterproof: false },
  { sku: 'PAD-PLS-PARASPEED-XL', name: 'Lót chuột Pulsar ParaSpeed V2 XL Cordura', brand: 'Pulsar', series: 'ParaSpeed V2', model: 'PMP11XLB', price: 690000, padType: 'speed', widthMm: 490, heightMm: 420, thicknessMm: 4, surfaceMaterial: 'Vải Cordura siêu nhanh', stitchedEdges: true, rgb: false, waterproof: true },
  { sku: 'PAD-PLS-ES2-3MM', name: 'Lót chuột Esports Pulsar ES2 3mm XL Black', brand: 'Pulsar', series: 'ES2', model: 'PES23XLB', price: 990000, padType: 'hybrid', widthMm: 490, heightMm: 420, thicknessMm: 3, surfaceMaterial: 'Vải dệt Hybrid + Đế Alpha Cell', stitchedEdges: true, rgb: false, waterproof: false },
  { sku: 'PAD-PLS-SUPERGLIDE-V2', name: 'Lót chuột Kính Cường Lực Pulsar Superglide Glass V2 XL', brand: 'Pulsar', series: 'Superglide V2', model: 'PSGV2XLB', price: 2390000, padType: 'hard', widthMm: 490, heightMm: 420, thicknessMm: 2.5, surfaceMaterial: 'Kính Aluminosilicate', stitchedEdges: false, rgb: false, waterproof: true },
  { sku: 'PAD-LOG-POWERPLAY', name: 'Lót chuột Sạc Không Dây Logitech G POWERPLAY', brand: 'Logitech', series: 'POWERPLAY', model: '943-000109', price: 2790000, padType: 'hybrid', widthMm: 321, heightMm: 344, thicknessMm: 4, surfaceMaterial: 'Kèm 2 mặt Vải + Cứng & Sạc không dây', stitchedEdges: false, rgb: true, waterproof: false },
  { sku: 'PAD-RAZ-SPHEX-V3', name: 'Lót chuột Siêu Mỏng Razer Sphex V3 Large (0.4mm)', brand: 'Razer', series: 'Sphex V3', model: 'RZ02-03820200', price: 490000, padType: 'hard', widthMm: 450, heightMm: 400, thicknessMm: 0.4, surfaceMaterial: 'Polycarbonate siêu mỏng', stitchedEdges: false, rgb: false, waterproof: true },
  { sku: 'PAD-STL-QCK-MINI', name: 'Lót chuột SteelSeries QcK Mini', brand: 'SteelSeries', series: 'QcK', model: '63005', price: 220000, padType: 'control', widthMm: 250, heightMm: 210, thicknessMm: 2, surfaceMaterial: 'Vải Micro-Woven QcK', stitchedEdges: false, rgb: false, waterproof: false }
];

export const mousepadsSeed = RAW_MOUSEPADS.map((p) =>
  buildCatalogItem({
    sku: p.sku,
    name: p.name,
    brand: p.brand,
    category: 'Mousepad',
    model: p.model,
    series: p.series,
    price: p.price,
    warrantyMonths: 12,
    description: `${p.name}, kích thước ${p.widthMm}x${p.heightMm}x${p.thicknessMm}mm, bề mặt ${p.surfaceMaterial}, loại ${p.padType}${p.stitchedEdges ? ', bo viền chống tưa' : ''}.`,
    tags: ['mousepad', p.padType, p.rgb ? 'rgb' : 'non-rgb'],
    specifications: {
      padType: p.padType,
      widthMm: p.widthMm,
      heightMm: p.heightMm,
      thicknessMm: p.thicknessMm,
      surfaceMaterial: p.surfaceMaterial,
      baseMaterial: 'Cao su tự nhiên chống trượt',
      stitchedEdges: p.stitchedEdges,
      rgb: p.rgb,
      waterproof: p.waterproof
    }
  })
);
