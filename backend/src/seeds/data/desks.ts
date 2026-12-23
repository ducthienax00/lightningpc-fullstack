import { buildCatalogItem } from './helpers';

interface DeskDef {
  sku: string;
  name: string;
  brand: string;
  series: string;
  model: string;
  deskType: 'gaming' | 'ergonomic' | 'standing' | 'electric_standing' | 'corner';
  price: number;
  widthCm: number;
  depthCm: number;
  heightCm: string;
  material: string;
  maxLoadKg: number;
  heightAdjustable: boolean;
  motorCount: number;
  rgb: boolean;
}

const RAW_DESKS: DeskDef[] = [
  { sku: 'DSK-CGR-MARS120', name: 'Bàn Gaming Cougar Mars 120 RGB', brand: 'Cougar', series: 'Mars', model: 'MARS-120', deskType: 'gaming', price: 4990000, widthCm: 120, depthCm: 74, heightCm: '75 / 80 / 85 cm', material: 'Mặt Carbon + Khung thép', maxLoadKg: 150, heightAdjustable: true, motorCount: 0, rgb: true },
  { sku: 'DSK-CGR-MARS150', name: 'Bàn Gaming Cougar Mars 150 RGB', brand: 'Cougar', series: 'Mars', model: 'MARS-150', deskType: 'gaming', price: 5990000, widthCm: 150, depthCm: 77, heightCm: '75 / 80 / 85 cm', material: 'Mặt Carbon + Khung thép', maxLoadKg: 150, heightAdjustable: true, motorCount: 0, rgb: true },
  { sku: 'DSK-CGR-MARSPRO', name: 'Bàn Gaming Cougar Mars Pro 150 RGB Type-C', brand: 'Cougar', series: 'Mars Pro', model: 'MARS-PRO-150', deskType: 'gaming', price: 6690000, widthCm: 150, depthCm: 77, heightCm: '75 / 80 / 85 cm', material: 'Mặt Carbon + Khung thép', maxLoadKg: 150, heightAdjustable: true, motorCount: 0, rgb: true },
  { sku: 'DSK-CGR-E-MARS', name: 'Bàn Nâng Hạ Điện Cougar E-MARS 150 RGB', brand: 'Cougar', series: 'E-MARS', model: 'E-MARS-150', deskType: 'electric_standing', price: 9990000, widthCm: 150, depthCm: 77, heightCm: '70 - 115 cm', material: 'Gỗ MDF Carbon + Thép', maxLoadKg: 100, heightAdjustable: true, motorCount: 2, rgb: true },
  { sku: 'DSK-CGR-ROYAL120', name: 'Bàn Nâng Hạ Công Thái Học Cougar Royal 120', brand: 'Cougar', series: 'Royal', model: 'ROYAL-120', deskType: 'electric_standing', price: 7990000, widthCm: 120, depthCm: 70, heightCm: '73 - 118 cm', material: 'Mặt gỗ + Thép', maxLoadKg: 80, heightAdjustable: true, motorCount: 1, rgb: false },
  { sku: 'DSK-EDR-EGD1201', name: 'Bàn Gaming E-Dra EGD1201 Chân Chữ Z (120x60cm)', brand: 'E-Dra', series: 'EGD', model: 'EGD1201', deskType: 'gaming', price: 1490000, widthCm: 120, depthCm: 60, heightCm: '75 cm', material: 'Mặt phủ Carbon + Thép sơn tĩnh điện', maxLoadKg: 80, heightAdjustable: false, motorCount: 0, rgb: false },
  { sku: 'DSK-EDR-EGD1401', name: 'Bàn Gaming E-Dra EGD1401 Chân Chữ K (140x60cm)', brand: 'E-Dra', series: 'EGD', model: 'EGD1401', deskType: 'gaming', price: 1890000, widthCm: 140, depthCm: 60, heightCm: '75 cm', material: 'Mặt phủ Carbon + Thép', maxLoadKg: 100, heightAdjustable: false, motorCount: 0, rgb: false },
  { sku: 'DSK-EDR-ELSD120', name: 'Bàn Nâng Hạ Điện E-Dra ELSD12060 (120x60cm)', brand: 'E-Dra', series: 'ELSD', model: 'ELSD12060', deskType: 'electric_standing', price: 4290000, widthCm: 120, depthCm: 60, heightCm: '72 - 118 cm', material: 'Gỗ MDF + Khung thép', maxLoadKg: 80, heightAdjustable: true, motorCount: 1, rgb: false },
  { sku: 'DSK-EDR-ELSD140', name: 'Bàn Nâng Hạ Điện E-Dra ELSD14060 Pro (140x60cm)', brand: 'E-Dra', series: 'ELSD', model: 'ELSD14060', deskType: 'electric_standing', price: 5490000, widthCm: 140, depthCm: 60, heightCm: '72 - 118 cm', material: 'Gỗ MDF + Khung thép', maxLoadKg: 100, heightAdjustable: true, motorCount: 2, rgb: false },
  { sku: 'DSK-EDR-CORNER', name: 'Bàn Gaming Góc Chữ L E-Dra EGD-L140', brand: 'E-Dra', series: 'Corner', model: 'EGD-L140', deskType: 'corner', price: 2990000, widthCm: 140, depthCm: 100, heightCm: '75 cm', material: 'Mặt phủ Carbon + Thép', maxLoadKg: 100, heightAdjustable: false, motorCount: 0, rgb: false },
  { sku: 'DSK-DXR-GD1000', name: 'Bàn Gaming DXRacer GD1000 Black', brand: 'DXRacer', series: 'GD1000', model: 'GD1000-N', deskType: 'gaming', price: 4490000, widthCm: 120, depthCm: 68, heightCm: '75 cm', material: 'Mặt ABS + Khung thép', maxLoadKg: 100, heightAdjustable: false, motorCount: 0, rgb: false },
  { sku: 'DSK-DXR-GD2000', name: 'Bàn Gaming DXRacer GD2000 Pro', brand: 'DXRacer', series: 'GD2000', model: 'GD2000-N', deskType: 'gaming', price: 5990000, widthCm: 140, depthCm: 75, heightCm: '75 cm', material: 'Mặt Carbon + Khung thép', maxLoadKg: 120, heightAdjustable: false, motorCount: 0, rgb: true },
  { sku: 'DSK-FLX-E1-120', name: 'Bàn Nâng Hạ Điện FlexiSpot E1 (120x60cm)', brand: 'FlexiSpot', series: 'E1', model: 'E1-12060', deskType: 'electric_standing', price: 5490000, widthCm: 120, depthCm: 60, heightCm: '71 - 121 cm', material: 'Gỗ MFC + Thép', maxLoadKg: 70, heightAdjustable: true, motorCount: 1, rgb: false },
  { sku: 'DSK-FLX-E2-140', name: 'Bàn Nâng Hạ Điện FlexiSpot E2 (140x70cm)', brand: 'FlexiSpot', series: 'E2', model: 'E2-14070', deskType: 'electric_standing', price: 6990000, widthCm: 140, depthCm: 70, heightCm: '71 - 121 cm', material: 'Gỗ MFC + Thép', maxLoadKg: 80, heightAdjustable: true, motorCount: 1, rgb: false },
  { sku: 'DSK-FLX-E5-140', name: 'Bàn Nâng Hạ Điện 2 Động Cơ FlexiSpot E5 (140x70cm)', brand: 'FlexiSpot', series: 'E5', model: 'E5-14070', deskType: 'electric_standing', price: 9490000, widthCm: 140, depthCm: 70, heightCm: '62 - 127 cm', material: 'Gỗ tre / MDF + Thép 3 đoạn', maxLoadKg: 125, heightAdjustable: true, motorCount: 2, rgb: false },
  { sku: 'DSK-FLX-E7-160', name: 'Bàn Nâng Hạ Điện Cao Cấp FlexiSpot E7 (160x80cm)', brand: 'FlexiSpot', series: 'E7', model: 'E7-16080', deskType: 'electric_standing', price: 11990000, widthCm: 160, depthCm: 80, heightCm: '58 - 123 cm', material: 'Gỗ nguyên tấm + Thép', maxLoadKg: 160, heightAdjustable: true, motorCount: 2, rgb: false },
  { sku: 'DSK-FLX-E7PRO-160', name: 'Bàn Nâng Hạ Điện FlexiSpot E7 Pro (160x80cm)', brand: 'FlexiSpot', series: 'E7 Pro', model: 'E7-PRO-160', deskType: 'electric_standing', price: 13990000, widthCm: 160, depthCm: 80, heightCm: '63.5 - 128.5 cm', material: 'Gỗ cao cấp + Thép C-Frame', maxLoadKg: 200, heightAdjustable: true, motorCount: 2, rgb: false },
  { sku: 'DSK-FLX-E7L', name: 'Bàn Nâng Hạ Góc Chữ L FlexiSpot E7L (3 Động Cơ)', brand: 'FlexiSpot', series: 'E7L', model: 'E7L-CORNER', deskType: 'corner', price: 15990000, widthCm: 180, depthCm: 120, heightCm: '63.5 - 128.5 cm', material: 'Gỗ cao cấp + Thép', maxLoadKg: 150, heightAdjustable: true, motorCount: 3, rgb: false },
  { sku: 'DSK-SEC-MAGNUS-M', name: 'Bàn Gaming Kim Loại Secretlab MAGNUS Metal Desk', brand: 'Secretlab', series: 'MAGNUS', model: 'MAGNUS-150', deskType: 'gaming', price: 13990000, widthCm: 150, depthCm: 70, heightCm: '73.5 cm', material: 'Thép nguyên khối + Tấm lót da từ tính', maxLoadKg: 100, heightAdjustable: false, motorCount: 0, rgb: true },
  { sku: 'DSK-SEC-MAGNUS-PRO', name: 'Bàn Nâng Hạ Điện Secretlab MAGNUS Pro 150cm', brand: 'Secretlab', series: 'MAGNUS Pro', model: 'MAGNUS-PRO-150', deskType: 'electric_standing', price: 21990000, widthCm: 150, depthCm: 70, heightCm: '65 - 125 cm', material: 'Thép + Hệ thống đi dây ẩn', maxLoadKg: 120, heightAdjustable: true, motorCount: 2, rgb: true },
  { sku: 'DSK-SEC-MAGNUS-PROXL', name: 'Bàn Nâng Hạ Điện Secretlab MAGNUS Pro XL 177cm', brand: 'Secretlab', series: 'MAGNUS Pro XL', model: 'MAGNUS-PRO-XL', deskType: 'electric_standing', price: 24990000, widthCm: 177, depthCm: 80, heightCm: '65 - 125 cm', material: 'Thép + Hệ thống đi dây ẩn', maxLoadKg: 120, heightAdjustable: true, motorCount: 2, rgb: true },
  { sku: 'DSK-FLX-EN1-100', name: 'Bàn Nâng Hạ Nhỏ Gọn FlexiSpot EN1 (100x60cm)', brand: 'FlexiSpot', series: 'EN1', model: 'EN1-10060', deskType: 'standing', price: 4790000, widthCm: 100, depthCm: 60, heightCm: '71 - 121 cm', material: 'Gỗ MFC + Thép', maxLoadKg: 70, heightAdjustable: true, motorCount: 1, rgb: false },
  { sku: 'DSK-EDR-EGD160', name: 'Bàn Gaming Mặt Rộng E-Dra EGD160 (160x75cm)', brand: 'E-Dra', series: 'EGD', model: 'EGD160', deskType: 'ergonomic', price: 2490000, widthCm: 160, depthCm: 75, heightCm: '75 cm', material: 'Mặt gỗ công nghiệp + Thép', maxLoadKg: 120, heightAdjustable: false, motorCount: 0, rgb: false },
  { sku: 'DSK-CGR-ROYAL150', name: 'Bàn Nâng Hạ Công Thái Học Cougar Royal 150', brand: 'Cougar', series: 'Royal', model: 'ROYAL-150', deskType: 'electric_standing', price: 9490000, widthCm: 150, depthCm: 80, heightCm: '73 - 118 cm', material: 'Gỗ cao cấp + Thép', maxLoadKg: 100, heightAdjustable: true, motorCount: 2, rgb: false },
  { sku: 'DSK-FLX-EG1-120', name: 'Bàn Làm Việc Công Thái Học FlexiSpot EG1', brand: 'FlexiSpot', series: 'EG1', model: 'EG1-12060', deskType: 'ergonomic', price: 4990000, widthCm: 120, depthCm: 60, heightCm: '71 - 121 cm', material: 'Gỗ MFC + Thép', maxLoadKg: 70, heightAdjustable: true, motorCount: 1, rgb: false }
];

export const desksSeed = RAW_DESKS.map((d) =>
  buildCatalogItem({
    sku: d.sku,
    name: d.name,
    brand: d.brand,
    category: 'Desk',
    model: d.model,
    series: d.series,
    price: d.price,
    warrantyMonths: 24,
    description: `${d.name}, kích thước ${d.widthCm} x ${d.depthCm} cm, chiều cao ${d.heightCm}, chất liệu ${d.material}, tải trọng tối đa ${d.maxLoadKg}kg.`,
    tags: ['desk', d.deskType, d.heightAdjustable ? 'standing-desk' : 'fixed-desk'],
    specifications: {
      deskType: d.deskType,
      widthCm: d.widthCm,
      depthCm: d.depthCm,
      heightCm: d.heightCm,
      material: d.material,
      maxLoadKg: d.maxLoadKg,
      heightAdjustable: d.heightAdjustable,
      motorCount: d.motorCount,
      cableManagement: true,
      rgb: d.rgb
    }
  })
);
