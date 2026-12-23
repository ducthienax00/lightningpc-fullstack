import { buildCatalogItem } from './helpers';

interface ChairDef {
  sku: string;
  name: string;
  brand: string;
  series: string;
  model: string;
  chairType: 'gaming' | 'ergonomic';
  price: number;
  material: string;
  maxWeightKg: number;
  recliningAngle: string;
  armrest: string;
}

const RAW_CHAIRS: ChairDef[] = [
  { sku: 'CHR-SEC-TITAN-R', name: 'Ghế Gaming Secretlab TITAN Evo Regular Stealth', brand: 'Secretlab', series: 'TITAN Evo', model: 'TITAN-EVO-R-STEALTH', price: 12990000, chairType: 'gaming', material: 'Da NEO Hybrid Leatherette', maxWeightKg: 130, recliningAngle: '165°', armrest: '4D từ tính' },
  { sku: 'CHR-SEC-TITAN-SW', name: 'Ghế Gaming Secretlab TITAN Evo Regular SoftWeave Plus', brand: 'Secretlab', series: 'TITAN Evo', model: 'TITAN-EVO-R-SW', price: 13490000, chairType: 'gaming', material: 'Vải SoftWeave Plus', maxWeightKg: 130, recliningAngle: '165°', armrest: '4D từ tính' },
  { sku: 'CHR-SEC-TITAN-XL', name: 'Ghế Gaming Secretlab TITAN Evo XL Black', brand: 'Secretlab', series: 'TITAN Evo XL', model: 'TITAN-EVO-XL', price: 14490000, chairType: 'gaming', material: 'Da NEO Hybrid Leatherette', maxWeightKg: 180, recliningAngle: '165°', armrest: '4D từ tính' },
  { sku: 'CHR-SEC-NUEVO', name: 'Ghế Công Thái Học Secretlab NeueChair Silver', brand: 'Secretlab', series: 'NeueChair', model: 'NEUE-SILVER', price: 14990000, chairType: 'ergonomic', material: 'Lưới 3 lớp Dupont + Khung nhôm', maxWeightKg: 110, recliningAngle: '130°', armrest: '4D' },
  { sku: 'CHR-DXR-P132', name: 'Ghế Gaming DXRacer Prince P132 Black/Red', brand: 'DXRacer', series: 'Prince', model: 'GC-P132-NR', price: 4290000, chairType: 'gaming', material: 'Da PU cao cấp', maxWeightKg: 110, recliningAngle: '135°', armrest: '1D' },
  { sku: 'CHR-DXR-FORMULA', name: 'Ghế Gaming DXRacer Formula Series F08 Black', brand: 'DXRacer', series: 'Formula', model: 'GC-F08-N', price: 4990000, chairType: 'gaming', material: 'Da PU cao cấp', maxWeightKg: 115, recliningAngle: '135°', armrest: '3D' },
  { sku: 'CHR-DXR-CRAFT', name: 'Ghế Gaming DXRacer Craft Series Black', brand: 'DXRacer', series: 'Craft', model: 'GC-C001-N', price: 8490000, chairType: 'gaming', material: 'Da EPU siêu bền', maxWeightKg: 125, recliningAngle: '135°', armrest: '4D' },
  { sku: 'CHR-DXR-MASTER', name: 'Ghế Gaming DXRacer Master Series Modular', brand: 'DXRacer', series: 'Master', model: 'DMC-I233S-N', price: 10990000, chairType: 'gaming', material: 'Da Microfiber', maxWeightKg: 125, recliningAngle: '155°', armrest: '4D' },
  { sku: 'CHR-DXR-AIRPRO', name: 'Ghế Gaming Lưới Thoáng Khí DXRacer Air Pro', brand: 'DXRacer', series: 'Air', model: 'GCA-R72-N', price: 9490000, chairType: 'ergonomic', material: 'Lưới Mesh co giãn', maxWeightKg: 120, recliningAngle: '135°', armrest: '4D' },
  { sku: 'CHR-CGR-ARMOR-ONE', name: 'Ghế Gaming Cougar Armor One V2 Black', brand: 'Cougar', series: 'Armor One', model: 'ARMOR-ONE-V2', price: 4290000, chairType: 'gaming', material: 'Da PVC thoáng khí', maxWeightKg: 120, recliningAngle: '155°', armrest: '2D' },
  { sku: 'CHR-CGR-ARMOR-S', name: 'Ghế Gaming Cougar Armor S Royal', brand: 'Cougar', series: 'Armor S', model: 'ARMOR-S-ROYAL', price: 5490000, chairType: 'gaming', material: 'Da PVC cao cấp', maxWeightKg: 120, recliningAngle: '180°', armrest: '4D' },
  { sku: 'CHR-CGR-TITAN-PRO', name: 'Ghế Gaming Cougar Armor Titan Pro Royal', brand: 'Cougar', series: 'Armor Titan', model: 'ARMOR-TITAN-PRO', price: 8990000, chairType: 'gaming', material: 'Da PVC dày + Vải nhung', maxWeightKg: 160, recliningAngle: '170°', armrest: '4D' },
  { sku: 'CHR-CGR-TERMINATOR', name: 'Ghế Công Thái Học Gaming Cougar Terminator', brand: 'Cougar', series: 'Terminator', model: 'TERMINATOR-BLK', price: 16990000, chairType: 'ergonomic', material: 'Lưng FRP + Da Hyper-Dura', maxWeightKg: 135, recliningAngle: '135°', armrest: '4D kim loại' },
  { sku: 'CHR-CGR-DEFENSOR', name: 'Ghế Gaming Cougar Defensor Gray', brand: 'Cougar', series: 'Defensor', model: 'DEFENSOR-GRY', price: 6490000, chairType: 'gaming', material: 'Vải dệt thoáng khí', maxWeightKg: 120, recliningAngle: '155°', armrest: '4D' },
  { sku: 'CHR-CRS-T3-RUSH-23', name: 'Ghế Gaming Corsair T3 RUSH (2023) Charcoal', brand: 'Corsair', series: 'T3 RUSH', model: 'CF-9010057-WW', price: 6990000, chairType: 'gaming', material: 'Vải mềm thoáng khí', maxWeightKg: 120, recliningAngle: '160°', armrest: '4D' },
  { sku: 'CHR-CRS-TC100-FAB', name: 'Ghế Gaming Corsair TC100 RELAXED Fabric Black', brand: 'Corsair', series: 'TC100', model: 'CF-9010051-WW', price: 4890000, chairType: 'gaming', material: 'Vải thoáng khí', maxWeightKg: 120, recliningAngle: '160°', armrest: '2D' },
  { sku: 'CHR-CRS-TC100-LEA', name: 'Ghế Gaming Corsair TC100 RELAXED Leatherette Black', brand: 'Corsair', series: 'TC100', model: 'CF-9010050-WW', price: 4890000, chairType: 'gaming', material: 'Da PU mềm', maxWeightKg: 120, recliningAngle: '160°', armrest: '2D' },
  { sku: 'CHR-CRS-TC500-LUXE', name: 'Ghế Gaming Corsair TC500 LUXE Sherwood', brand: 'Corsair', series: 'TC500 LUXE', model: 'CF-9010068-WW', price: 11490000, chairType: 'gaming', material: 'Vải chần bông cao cấp', maxWeightKg: 120, recliningAngle: '160°', armrest: '4D Omniflex' },
  { sku: 'CHR-AND-PHANTOM3', name: 'Ghế Gaming AndaSeat Phantom 3 Black Fabric', brand: 'AndaSeat', series: 'Phantom 3', model: 'AD18-02-B-L', price: 5490000, chairType: 'gaming', material: 'Vải Linen thoáng khí', maxWeightKg: 120, recliningAngle: '160°', armrest: '2D' },
  { sku: 'CHR-AND-KAISER3-L', name: 'Ghế Gaming AndaSeat Kaiser 3 Size L Ash Gray', brand: 'AndaSeat', series: 'Kaiser 3', model: 'AD12Y-01-G-PV', price: 8990000, chairType: 'gaming', material: 'Da PVC DuraXtra / Vải Linen', maxWeightKg: 150, recliningAngle: '165°', armrest: '4D từ tính' },
  { sku: 'CHR-AND-KAISER3-XL', name: 'Ghế Gaming AndaSeat Kaiser 3 Size XL Elegant Black', brand: 'AndaSeat', series: 'Kaiser 3', model: 'AD12Y-02-B-XL', price: 9790000, chairType: 'gaming', material: 'Da PVC DuraXtra', maxWeightKg: 180, recliningAngle: '165°', armrest: '4D từ tính' },
  { sku: 'CHR-AND-KAISER4-XL', name: 'Ghế Gaming AndaSeat Kaiser 4 XL Cloudy White', brand: 'AndaSeat', series: 'Kaiser 4', model: 'AD12Y4-W-XL', price: 10990000, chairType: 'gaming', material: 'Da Silicone chống bám bẩn', maxWeightKg: 180, recliningAngle: '135°', armrest: '5D' },
  { sku: 'CHR-AND-XAIR', name: 'Ghế Công Thái Học AndaSeat X-Air Pro Mesh', brand: 'AndaSeat', series: 'X-Air', model: 'AD-XAIR-PRO', price: 7990000, chairType: 'ergonomic', material: 'Lưới Mesh cao cấp', maxWeightKg: 120, recliningAngle: '130°', armrest: '5D' },
  { sku: 'CHR-EDR-EGC207', name: 'Ghế Gaming E-Dra Citizen EGC207 Black', brand: 'E-Dra', series: 'Citizen', model: 'EGC207', price: 2190000, chairType: 'gaming', material: 'Da PU', maxWeightKg: 120, recliningAngle: '180°', armrest: '2D' },
  { sku: 'CHR-EDR-ARES', name: 'Ghế Gaming E-Dra Ares EGC2074 Plus Black', brand: 'E-Dra', series: 'Ares', model: 'EGC2074', price: 3490000, chairType: 'gaming', material: 'Da PU cao cấp', maxWeightKg: 150, recliningAngle: '180°', armrest: '4D' },
  { sku: 'CHR-EDR-HERCULES', name: 'Ghế Gaming E-Dra Hercules EGC203 Pro', brand: 'E-Dra', series: 'Hercules', model: 'EGC203-PRO', price: 3990000, chairType: 'gaming', material: 'Da PU nguyên miếng', maxWeightKg: 150, recliningAngle: '180°', armrest: '4D' },
  { sku: 'CHR-EDR-EEC215', name: 'Ghế Công Thái Học E-Dra EEC215 Black', brand: 'E-Dra', series: 'Ergonomic', model: 'EEC215', price: 2990000, chairType: 'ergonomic', material: 'Lưới thoáng khí', maxWeightKg: 120, recliningAngle: '135°', armrest: '3D' },
  { sku: 'CHR-EDR-EEC221', name: 'Ghế Công Thái Học E-Dra EEC221 Chân Hợp Kim', brand: 'E-Dra', series: 'Ergonomic', model: 'EEC221', price: 3890000, chairType: 'ergonomic', material: 'Lưới cao cấp + Nhôm đúc', maxWeightKg: 120, recliningAngle: '135°', armrest: '3D' },
  { sku: 'CHR-WAR-RAIDER', name: 'Ghế Gaming Warrior Raider Series WGC206 Black', brand: 'Warrior', series: 'Raider', model: 'WGC206', price: 2690000, chairType: 'gaming', material: 'Da PU chống xước', maxWeightKg: 120, recliningAngle: '135°', armrest: '2D' },
  { sku: 'CHR-WAR-MAIDEN', name: 'Ghế Gaming Warrior Maiden Series WGC307', brand: 'Warrior', series: 'Maiden', model: 'WGC307', price: 3590000, chairType: 'gaming', material: 'Da PU', maxWeightKg: 150, recliningAngle: '160°', armrest: '4D' },
  { sku: 'CHR-WAR-HERO-WEC502', name: 'Ghế Công Thái Học Warrior Hero Series WEC502', brand: 'Warrior', series: 'Hero', model: 'WEC502', price: 2990000, chairType: 'ergonomic', material: 'Lưới Fibone', maxWeightKg: 120, recliningAngle: '135°', armrest: '3D' },
  { sku: 'CHR-WAR-PALADIN', name: 'Ghế Công Thái Học Warrior Paladin WEC504 Plus', brand: 'Warrior', series: 'Paladin', model: 'WEC504-PLUS', price: 4290000, chairType: 'ergonomic', material: 'Lưới cao cấp', maxWeightKg: 130, recliningAngle: '135°', armrest: '4D' },
  { sku: 'CHR-WAR-CRUSADER', name: 'Ghế Công Thái Học Warrior Crusader WEC506', brand: 'Warrior', series: 'Crusader', model: 'WEC506', price: 4990000, chairType: 'ergonomic', material: 'Lưới nhập khẩu + Chân nhôm', maxWeightKg: 135, recliningAngle: '135°', armrest: '4D' },
  { sku: 'CHR-EDR-JUPITER', name: 'Ghế Gaming E-Dra Jupiter EGC204', brand: 'E-Dra', series: 'Jupiter', model: 'EGC204', price: 2790000, chairType: 'gaming', material: 'Da PU', maxWeightKg: 130, recliningAngle: '180°', armrest: '2D' },
  { sku: 'CHR-AND-KAISER2', name: 'Ghế Gaming AndaSeat Kaiser 2 Maroon Red', brand: 'AndaSeat', series: 'Kaiser 2', model: 'AD12XL-07-MR', price: 7990000, chairType: 'gaming', material: 'Da PVC DuraXtra', maxWeightKg: 180, recliningAngle: '160°', armrest: '4D' }
];

export const chairsSeed = RAW_CHAIRS.map((c) =>
  buildCatalogItem({
    sku: c.sku,
    name: c.name,
    brand: c.brand,
    category: 'Chair',
    model: c.model,
    series: c.series,
    price: c.price,
    warrantyMonths: 24,
    description: `${c.name}, chất liệu ${c.material}, tải trọng tối đa ${c.maxWeightKg}kg, ngả lưng ${c.recliningAngle}, kê tay ${c.armrest}.`,
    tags: ['chair', c.chairType],
    specifications: {
      chairType: c.chairType,
      material: c.material,
      maxWeightKg: c.maxWeightKg,
      heightAdjustment: true,
      recliningAngle: c.recliningAngle,
      lumbarSupport: 'Đệm lưng / Tựa thắt lưng',
      headrest: 'Gối đầu / Tựa đầu 2D',
      armrest: c.armrest,
      dimensions: null
    }
  })
);
