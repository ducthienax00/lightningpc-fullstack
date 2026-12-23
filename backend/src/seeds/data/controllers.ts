import { buildCatalogItem } from './helpers';

interface ControllerDef {
  sku: string;
  name: string;
  brand: string;
  series: string;
  model: string;
  price: number;
  connection: string;
  compatibility: string[];
  hallEffect: boolean;
  triggerType: string;
  weightGrams: number;
}

const RAW_CONTROLLERS: ControllerDef[] = [
  { sku: 'CTL-MS-XBOX-BLK', name: 'Tay cầm Microsoft Xbox Series X|S Carbon Black', brand: 'Microsoft', series: 'Xbox Wireless', model: 'QAT-00002', price: 1390000, connection: 'Bluetooth + Xbox Wireless + USB-C', compatibility: ['PC', 'Xbox Series X|S', 'Android', 'iOS'], hallEffect: false, triggerType: 'Impulse Triggers', weightGrams: 287 },
  { sku: 'CTL-MS-XBOX-WHT', name: 'Tay cầm Microsoft Xbox Series X|S Robot White', brand: 'Microsoft', series: 'Xbox Wireless', model: 'QAS-00002', price: 1390000, connection: 'Bluetooth + Xbox Wireless + USB-C', compatibility: ['PC', 'Xbox Series X|S', 'Android', 'iOS'], hallEffect: false, triggerType: 'Impulse Triggers', weightGrams: 287 },
  { sku: 'CTL-MS-XBOX-USB', name: 'Tay cầm Microsoft Xbox Wireless Controller + Cable for Windows', brand: 'Microsoft', series: 'Xbox Wireless', model: '1V8-00002', price: 1490000, connection: 'USB-C + Bluetooth + Xbox Wireless', compatibility: ['PC', 'Xbox Series X|S'], hallEffect: false, triggerType: 'Impulse Triggers', weightGrams: 287 },
  { sku: 'CTL-MS-ELITE2-CORE', name: 'Tay cầm Microsoft Xbox Elite Wireless Controller Series 2 Core', brand: 'Microsoft', series: 'Xbox Elite 2', model: '4IK-00002', price: 3290000, connection: 'Bluetooth + Xbox Wireless + USB-C', compatibility: ['PC', 'Xbox Series X|S'], hallEffect: false, triggerType: 'Hair Trigger Locks', weightGrams: 345 },
  { sku: 'CTL-MS-ELITE2-FULL', name: 'Tay cầm Microsoft Xbox Elite Wireless Controller Series 2 Full', brand: 'Microsoft', series: 'Xbox Elite 2', model: 'FST-00002', price: 4290000, connection: 'Bluetooth + Xbox Wireless + USB-C', compatibility: ['PC', 'Xbox Series X|S'], hallEffect: false, triggerType: 'Hair Trigger Locks', weightGrams: 345 },
  { sku: 'CTL-SNY-PS5-WHT', name: 'Tay cầm Sony PlayStation 5 DualSense White', brand: 'Sony', series: 'DualSense', model: 'CFI-ZCT1G', price: 1790000, connection: 'Bluetooth 5.1 + USB-C', compatibility: ['PC', 'PS5', 'Android', 'iOS'], hallEffect: false, triggerType: 'Adaptive Triggers', weightGrams: 280 },
  { sku: 'CTL-SNY-PS5-BLK', name: 'Tay cầm Sony PlayStation 5 DualSense Midnight Black', brand: 'Sony', series: 'DualSense', model: 'CFI-ZCT1G01', price: 1850000, connection: 'Bluetooth 5.1 + USB-C', compatibility: ['PC', 'PS5', 'Android', 'iOS'], hallEffect: false, triggerType: 'Adaptive Triggers', weightGrams: 280 },
  { sku: 'CTL-SNY-PS5-RED', name: 'Tay cầm Sony PlayStation 5 DualSense Cosmic Red', brand: 'Sony', series: 'DualSense', model: 'CFI-ZCT1G02', price: 1890000, connection: 'Bluetooth 5.1 + USB-C', compatibility: ['PC', 'PS5', 'Android', 'iOS'], hallEffect: false, triggerType: 'Adaptive Triggers', weightGrams: 280 },
  { sku: 'CTL-SNY-PS5-EDGE', name: 'Tay cầm Sony PlayStation 5 DualSense Edge Wireless', brand: 'Sony', series: 'DualSense Edge', model: 'CFI-ZCP1G', price: 5290000, connection: 'Bluetooth 5.1 + USB-C', compatibility: ['PC', 'PS5'], hallEffect: false, triggerType: 'Adjustable Adaptive Triggers', weightGrams: 325 },
  { sku: 'CTL-8BD-ULT-2C-WIRED', name: 'Tay cầm 8BitDo Ultimate 2C Wired Controller (Hall Effect)', brand: '8BitDo', series: 'Ultimate 2C', model: '80NC-WIRED', price: 590000, connection: 'Có dây USB', compatibility: ['PC', 'Android'], hallEffect: true, triggerType: 'Hall Effect Analog', weightGrams: 200 },
  { sku: 'CTL-8BD-ULT-2C-WL', name: 'Tay cầm không dây 8BitDo Ultimate 2C Wireless (Hall Effect)', brand: '8BitDo', series: 'Ultimate 2C', model: '80NC-WL', price: 790000, connection: '2.4GHz + Bluetooth + USB-C', compatibility: ['PC', 'Android'], hallEffect: true, triggerType: 'Hall Effect Analog', weightGrams: 200 },
  { sku: 'CTL-8BD-ULT-BT', name: 'Tay cầm không dây 8BitDo Ultimate Bluetooth + Charging Dock', brand: '8BitDo', series: 'Ultimate', model: '80NA', price: 1590000, connection: '2.4GHz + Bluetooth + USB-C', compatibility: ['PC', 'Nintendo Switch'], hallEffect: true, triggerType: 'Analog Triggers', weightGrams: 245 },
  { sku: 'CTL-8BD-PRO2', name: 'Tay cầm không dây 8BitDo Pro 2 Hall Effect Edition', brand: '8BitDo', series: 'Pro 2', model: '80GA-HE', price: 1190000, connection: 'Bluetooth + USB-C', compatibility: ['PC', 'Switch', 'Android', 'macOS'], hallEffect: true, triggerType: 'Analog Triggers', weightGrams: 228 },
  { sku: 'CTL-8BD-ULT-3MODE', name: 'Tay cầm 8BitDo Ultimate 3-Mode Controller for Xbox', brand: '8BitDo', series: 'Ultimate 3-Mode', model: '80ND', price: 1690000, connection: '2.4GHz + Bluetooth + USB-C', compatibility: ['PC', 'Xbox', 'Android'], hallEffect: true, triggerType: 'Hall Effect Triggers', weightGrams: 248 },
  { sku: 'CTL-LOG-F310', name: 'Tay cầm chơi game Logitech F310 Gamepad Wired', brand: 'Logitech', series: 'F-Series', model: '940-000112', price: 450000, connection: 'Có dây USB', compatibility: ['PC'], hallEffect: false, triggerType: 'Analog Triggers', weightGrams: 210 },
  { sku: 'CTL-LOG-F710', name: 'Tay cầm chơi game không dây Logitech F710 Wireless', brand: 'Logitech', series: 'F-Series', model: '940-000119', price: 890000, connection: '2.4GHz Nano Receiver', compatibility: ['PC'], hallEffect: false, triggerType: 'Analog Triggers', weightGrams: 280 },
  { sku: 'CTL-RAZ-WOLV-V2', name: 'Tay cầm Razer Wolverine V2 Wired Gaming Controller', brand: 'Razer', series: 'Wolverine V2', model: 'RZ06-03560100', price: 1990000, connection: 'Có dây USB', compatibility: ['PC', 'Xbox Series X|S'], hallEffect: false, triggerType: 'Hair-Trigger Mode', weightGrams: 274 },
  { sku: 'CTL-RAZ-WOLV-V2CH', name: 'Tay cầm Razer Wolverine V2 Chroma RGB', brand: 'Razer', series: 'Wolverine V2', model: 'RZ06-04010100', price: 3290000, connection: 'Có dây USB-C', compatibility: ['PC', 'Xbox Series X|S'], hallEffect: false, triggerType: 'Hair-Trigger Mode', weightGrams: 270 },
  { sku: 'CTL-RAZ-WOLV-V3PRO', name: 'Tay cầm không dây Razer Wolverine V3 Pro (Hall Effect)', brand: 'Razer', series: 'Wolverine V3', model: 'RZ06-05200100', price: 4990000, connection: '2.4GHz HyperSpeed + USB-C', compatibility: ['PC', 'Xbox Series X|S'], hallEffect: true, triggerType: 'Razer Pro HyperTriggers', weightGrams: 304 },
  { sku: 'CTL-RAZ-KISHI-V2', name: 'Tay cầm Mobile Razer Kishi V2 USB-C', brand: 'Razer', series: 'Kishi', model: 'RZ06-05110100', price: 2290000, connection: 'USB-C Direct', compatibility: ['Android', 'iPhone 15/16'], hallEffect: false, triggerType: 'Microswitch Triggers', weightGrams: 123 },
  { sku: 'CTL-GSR-G7SE', name: 'Tay cầm GameSir G7 SE Wired (Hall Effect Sticks & Triggers)', brand: 'GameSir', series: 'G7 SE', model: 'G7-SE', price: 1090000, connection: 'Có dây USB-C', compatibility: ['PC', 'Xbox Series X|S'], hallEffect: true, triggerType: 'Hall Effect Analog', weightGrams: 221 },
  { sku: 'CTL-GSR-NOVALITE', name: 'Tay cầm không dây GameSir Nova Lite Tri-Mode (Hall Effect)', brand: 'GameSir', series: 'Nova Lite', model: 'NOVA-LITE', price: 590000, connection: '2.4GHz + Bluetooth + USB-C', compatibility: ['PC', 'Switch', 'Android', 'iOS'], hallEffect: true, triggerType: 'Analog Triggers', weightGrams: 205 },
  { sku: 'CTL-GSR-CYCLONE2', name: 'Tay cầm không dây GameSir Cyclone 2 TMR + Charging Dock', brand: 'GameSir', series: 'Cyclone 2', model: 'CYCLONE-2', price: 1390000, connection: '2.4GHz + Bluetooth + USB-C', compatibility: ['PC', 'Switch', 'Android', 'iOS'], hallEffect: true, triggerType: 'Microswitch / Analog Dual', weightGrams: 229 },
  { sku: 'CTL-GSR-T4K', name: 'Tay cầm GameSir T4 Kaleid Transparent RGB (Hall Effect)', brand: 'GameSir', series: 'T4 Kaleid', model: 'T4K', price: 990000, connection: 'Có dây USB-C', compatibility: ['PC', 'Switch', 'Android'], hallEffect: true, triggerType: 'Hall Effect Analog', weightGrams: 212 },
  { sku: 'CTL-GSR-TARANTULA', name: 'Tay cầm không dây GameSir Tarantula Pro TMR', brand: 'GameSir', series: 'Tarantula', model: 'TARANTULA-PRO', price: 1790000, connection: '2.4GHz + Bluetooth + USB-C', compatibility: ['PC', 'Switch', 'Android', 'iOS'], hallEffect: true, triggerType: 'Dual Hall Effect / Hair Trigger', weightGrams: 245 }
];

export const controllersSeed = RAW_CONTROLLERS.map((c) =>
  buildCatalogItem({
    sku: c.sku,
    name: c.name,
    brand: c.brand,
    category: 'Controller',
    model: c.model,
    series: c.series,
    price: c.price,
    warrantyMonths: 12,
    description: `${c.name}, kết nối ${c.connection}, tương thích ${c.compatibility.join(', ')}${c.hallEffect ? ', trang bị cần Hall Effect chống trôi' : ''}.`,
    tags: ['controller', 'gamepad', c.hallEffect ? 'hall-effect' : 'standard'],
    specifications: {
      connection: c.connection,
      compatibility: c.compatibility,
      buttons: 14,
      hallEffect: c.hallEffect,
      vibration: true,
      triggerType: c.triggerType,
      batteryLife: c.connection.includes('Có dây') ? null : '12 - 30 giờ',
      weightGrams: c.weightGrams
    }
  })
);
