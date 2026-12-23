import { buildCatalogItem } from './helpers';

interface CaseDef {
  sku: string;
  name: string;
  brand: string;
  series: string;
  model: string;
  price: number;
  caseType: 'Mini-ITX' | 'Micro-ATX' | 'Mid-Tower ATX' | 'Full-Tower E-ATX';
  supportedMotherboards: string[];
  maxGpuLengthMm: number;
  maxCoolerHeightMm: number;
  radiatorSupport: string[];
  includedFans: number;
  usbTypeC: boolean;
}

const RAW_CASES: CaseDef[] = [
  // LIAN LI (9 models)
  { sku: 'CASE-LNL-O11D-EVO-B', name: 'Vỏ Case Lian Li O11 Dynamic EVO Black', brand: 'Lian Li', series: 'O11 Dynamic', model: 'O11DEX', price: 3990000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['E-ATX', 'ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 422, maxCoolerHeightMm: 167, radiatorSupport: ['360mm', '280mm', '240mm'], includedFans: 0, usbTypeC: true },
  { sku: 'CASE-LNL-O11D-EVO-W', name: 'Vỏ Case Lian Li O11 Dynamic EVO White', brand: 'Lian Li', series: 'O11 Dynamic', model: 'O11DEW', price: 4190000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['E-ATX', 'ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 422, maxCoolerHeightMm: 167, radiatorSupport: ['360mm', '280mm', '240mm'], includedFans: 0, usbTypeC: true },
  { sku: 'CASE-LNL-O11V-B', name: 'Vỏ Case Lian Li O11 Vision Black', brand: 'Lian Li', series: 'O11 Vision', model: 'O11VX', price: 3690000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['E-ATX', 'ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 455, maxCoolerHeightMm: 167, radiatorSupport: ['360mm', '240mm'], includedFans: 0, usbTypeC: true },
  { sku: 'CASE-LNL-LANC216-B', name: 'Vỏ Case Lian Li LANCOOL 216 RGB Black', brand: 'Lian Li', series: 'LANCOOL', model: 'LANCOOL 216RX', price: 2590000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['E-ATX', 'ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 392, maxCoolerHeightMm: 180, radiatorSupport: ['360mm', '280mm', '240mm'], includedFans: 3, usbTypeC: true },
  { sku: 'CASE-LNL-LANC216-W', name: 'Vỏ Case Lian Li LANCOOL 216 RGB White', brand: 'Lian Li', series: 'LANCOOL', model: 'LANCOOL 216RW', price: 2690000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['E-ATX', 'ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 392, maxCoolerHeightMm: 180, radiatorSupport: ['360mm', '280mm', '240mm'], includedFans: 3, usbTypeC: true },
  { sku: 'CASE-LNL-LANC207-B', name: 'Vỏ Case Lian Li LANCOOL 207 Black', brand: 'Lian Li', series: 'LANCOOL', model: 'LANCOOL 207X', price: 2190000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 375, maxCoolerHeightMm: 180, radiatorSupport: ['360mm', '240mm'], includedFans: 4, usbTypeC: true },
  { sku: 'CASE-LNL-A3-MATX-B', name: 'Vỏ Case Lian Li A3-mATX Black', brand: 'Lian Li', series: 'DAN A3', model: 'A3X', price: 1890000, caseType: 'Micro-ATX', supportedMotherboards: ['mATX', 'Mini-ITX'], maxGpuLengthMm: 415, maxCoolerHeightMm: 165, radiatorSupport: ['360mm', '280mm', '240mm'], includedFans: 0, usbTypeC: true },
  { sku: 'CASE-LNL-A4H2O-B', name: 'Vỏ Case Lian Li DAN A4-H2O PCIe 4.0 Black', brand: 'Lian Li', series: 'DAN A4', model: 'A4-H2O X4', price: 3690000, caseType: 'Mini-ITX', supportedMotherboards: ['Mini-ITX'], maxGpuLengthMm: 322, maxCoolerHeightMm: 55, radiatorSupport: ['240mm'], includedFans: 0, usbTypeC: true },
  { sku: 'CASE-LNL-Q58-W', name: 'Vỏ Case Lian Li Q58 PCIe 4.0 White', brand: 'Lian Li', series: 'Q58', model: 'Q58W4', price: 3290000, caseType: 'Mini-ITX', supportedMotherboards: ['Mini-ITX'], maxGpuLengthMm: 320, maxCoolerHeightMm: 67, radiatorSupport: ['280mm', '240mm'], includedFans: 0, usbTypeC: true },

  // NZXT (8 models)
  { sku: 'CASE-NZXT-H5FLOW-B', name: 'Vỏ Case NZXT H5 Flow (2024) Black', brand: 'NZXT', series: 'H5', model: 'CC-H52FB-01', price: 2290000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 410, maxCoolerHeightMm: 170, radiatorSupport: ['360mm', '280mm', '240mm'], includedFans: 2, usbTypeC: true },
  { sku: 'CASE-NZXT-H5FLOW-W', name: 'Vỏ Case NZXT H5 Flow (2024) White', brand: 'NZXT', series: 'H5', model: 'CC-H52FW-01', price: 2390000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 410, maxCoolerHeightMm: 170, radiatorSupport: ['360mm', '280mm', '240mm'], includedFans: 2, usbTypeC: true },
  { sku: 'CASE-NZXT-H6FLOW-B', name: 'Vỏ Case NZXT H6 Flow RGB Black', brand: 'NZXT', series: 'H6', model: 'CC-H61FB-R1', price: 3190000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 365, maxCoolerHeightMm: 163, radiatorSupport: ['360mm', '280mm', '240mm'], includedFans: 3, usbTypeC: true },
  { sku: 'CASE-NZXT-H6FLOW-W', name: 'Vỏ Case NZXT H6 Flow RGB White', brand: 'NZXT', series: 'H6', model: 'CC-H61FW-R1', price: 3290000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 365, maxCoolerHeightMm: 163, radiatorSupport: ['360mm', '280mm', '240mm'], includedFans: 3, usbTypeC: true },
  { sku: 'CASE-NZXT-H7FLOW-B', name: 'Vỏ Case NZXT H7 Flow RGB Black', brand: 'NZXT', series: 'H7', model: 'CM-H72FB-R1', price: 3690000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['E-ATX', 'ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 410, maxCoolerHeightMm: 185, radiatorSupport: ['420mm', '360mm', '280mm', '240mm'], includedFans: 3, usbTypeC: true },
  { sku: 'CASE-NZXT-H9FLOW-B', name: 'Vỏ Case NZXT H9 Flow Black', brand: 'NZXT', series: 'H9', model: 'CM-H91FB-01', price: 4290000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 435, maxCoolerHeightMm: 165, radiatorSupport: ['360mm', '280mm', '240mm'], includedFans: 4, usbTypeC: true },
  { sku: 'CASE-NZXT-H9ELITE-W', name: 'Vỏ Case NZXT H9 Elite White', brand: 'NZXT', series: 'H9', model: 'CM-H91EW-01', price: 5990000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 435, maxCoolerHeightMm: 165, radiatorSupport: ['360mm', '280mm', '240mm'], includedFans: 4, usbTypeC: true },
  { sku: 'CASE-NZXT-H1V2-B', name: 'Vỏ Case NZXT H1 V2 (Mini-ITX)', brand: 'NZXT', series: 'H1', model: 'CS-H11BB-US', price: 4990000, caseType: 'Mini-ITX', supportedMotherboards: ['Mini-ITX'], maxGpuLengthMm: 324, maxCoolerHeightMm: 55, radiatorSupport: ['140mm'], includedFans: 1, usbTypeC: true },

  // CORSAIR (7 models)
  { sku: 'CASE-CRS-3000D-B', name: 'Vỏ Case Corsair 3000D Airflow Black', brand: 'Corsair', series: '3000D', model: 'CC-9011251-WW', price: 1990000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 360, maxCoolerHeightMm: 170, radiatorSupport: ['360mm', '280mm', '240mm'], includedFans: 2, usbTypeC: false },
  { sku: 'CASE-CRS-4000D-B', name: 'Vỏ Case Corsair 4000D Airflow Black', brand: 'Corsair', series: '4000D', model: 'CC-9011200-WW', price: 2490000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['E-ATX', 'ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 360, maxCoolerHeightMm: 170, radiatorSupport: ['360mm', '280mm', '240mm'], includedFans: 2, usbTypeC: true },
  { sku: 'CASE-CRS-4000D-W', name: 'Vỏ Case Corsair 4000D Airflow White', brand: 'Corsair', series: '4000D', model: 'CC-9011201-WW', price: 2590000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['E-ATX', 'ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 360, maxCoolerHeightMm: 170, radiatorSupport: ['360mm', '280mm', '240mm'], includedFans: 2, usbTypeC: true },
  { sku: 'CASE-CRS-5000D-B', name: 'Vỏ Case Corsair 5000D Airflow Black', brand: 'Corsair', series: '5000D', model: 'CC-9011210-WW', price: 3790000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['E-ATX', 'ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 420, maxCoolerHeightMm: 170, radiatorSupport: ['360mm', '280mm', '240mm'], includedFans: 2, usbTypeC: true },
  { sku: 'CASE-CRS-3500X-ARGB', name: 'Vỏ Case Corsair 3500X ARGB Black', brand: 'Corsair', series: '3500X', model: 'CC-9011278-WW', price: 2890000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['E-ATX', 'ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 410, maxCoolerHeightMm: 170, radiatorSupport: ['360mm', '280mm', '240mm'], includedFans: 3, usbTypeC: true },
  { sku: 'CASE-CRS-6500X-W', name: 'Vỏ Case Corsair 6500X Mid-Tower Dual Chamber White', brand: 'Corsair', series: '6500X', model: 'CC-9011258-WW', price: 4690000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 400, maxCoolerHeightMm: 190, radiatorSupport: ['360mm', '280mm', '240mm'], includedFans: 0, usbTypeC: true },
  { sku: 'CASE-CRS-7000D-B', name: 'Vỏ Case Corsair 7000D Airflow Full-Tower Black', brand: 'Corsair', series: '7000D', model: 'CC-9011218-WW', price: 6290000, caseType: 'Full-Tower E-ATX', supportedMotherboards: ['E-ATX', 'ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 450, maxCoolerHeightMm: 190, radiatorSupport: ['420mm', '360mm', '280mm', '240mm'], includedFans: 3, usbTypeC: true },

  // MONTECH (6 models)
  { sku: 'CASE-MNT-AIR100-B', name: 'Vỏ Case Montech AIR 100 ARGB Black (mATX)', brand: 'Montech', series: 'AIR 100', model: 'AIR 100 ARGB BLACK', price: 1290000, caseType: 'Micro-ATX', supportedMotherboards: ['mATX', 'Mini-ITX'], maxGpuLengthMm: 330, maxCoolerHeightMm: 161, radiatorSupport: ['280mm', '240mm'], includedFans: 4, usbTypeC: false },
  { sku: 'CASE-MNT-AIR100-W', name: 'Vỏ Case Montech AIR 100 ARGB White (mATX)', brand: 'Montech', series: 'AIR 100', model: 'AIR 100 ARGB WHITE', price: 1350000, caseType: 'Micro-ATX', supportedMotherboards: ['mATX', 'Mini-ITX'], maxGpuLengthMm: 330, maxCoolerHeightMm: 161, radiatorSupport: ['280mm', '240mm'], includedFans: 4, usbTypeC: false },
  { sku: 'CASE-MNT-AIR903-MAX', name: 'Vỏ Case Montech AIR 903 MAX Black', brand: 'Montech', series: 'AIR 903', model: 'AIR 903 MAX BLACK', price: 1790000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['E-ATX', 'ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 400, maxCoolerHeightMm: 180, radiatorSupport: ['360mm', '280mm', '240mm'], includedFans: 4, usbTypeC: true },
  { sku: 'CASE-MNT-SKY2-B', name: 'Vỏ Case Montech SKY TWO Black', brand: 'Montech', series: 'SKY TWO', model: 'SKY TWO BLACK', price: 2190000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 400, maxCoolerHeightMm: 168, radiatorSupport: ['360mm', '280mm', '240mm'], includedFans: 4, usbTypeC: true },
  { sku: 'CASE-MNT-KING95-PRO-B', name: 'Vỏ Case Montech KING 95 PRO Black', brand: 'Montech', series: 'KING 95', model: 'KING 95 PRO BLACK', price: 3390000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 420, maxCoolerHeightMm: 175, radiatorSupport: ['360mm', '280mm', '240mm'], includedFans: 6, usbTypeC: true },
  { sku: 'CASE-MNT-XR-W', name: 'Vỏ Case Montech XR White', brand: 'Montech', series: 'XR', model: 'XR WHITE', price: 1590000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 420, maxCoolerHeightMm: 175, radiatorSupport: ['360mm', '240mm'], includedFans: 3, usbTypeC: true },

  // DEEPCOOL (7 models)
  { sku: 'CASE-DPC-MACUBE110-B', name: 'Vỏ Case DeepCool MACUBE 110 Black (mATX)', brand: 'DeepCool', series: 'MACUBE', model: 'R-MACUBE110-BKNGM1N-G-1', price: 990000, caseType: 'Micro-ATX', supportedMotherboards: ['mATX', 'Mini-ITX'], maxGpuLengthMm: 320, maxCoolerHeightMm: 165, radiatorSupport: ['280mm', '240mm'], includedFans: 1, usbTypeC: false },
  { sku: 'CASE-DPC-CH370-B', name: 'Vỏ Case DeepCool CH370 Black (mATX)', brand: 'DeepCool', series: 'CH370', model: 'R-CH370-BKNAM1-G-1', price: 1390000, caseType: 'Micro-ATX', supportedMotherboards: ['mATX', 'Mini-ITX'], maxGpuLengthMm: 320, maxCoolerHeightMm: 165, radiatorSupport: ['360mm', '240mm'], includedFans: 1, usbTypeC: false },
  { sku: 'CASE-DPC-CH560-DGT', name: 'Vỏ Case DeepCool CH560 DIGITAL Black', brand: 'DeepCool', series: 'CH560', model: 'R-CH560-BKAPE4D-G-1', price: 2490000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['E-ATX', 'ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 380, maxCoolerHeightMm: 175, radiatorSupport: ['360mm', '280mm', '240mm'], includedFans: 4, usbTypeC: true },
  { sku: 'CASE-DPC-CC560-V2', name: 'Vỏ Case DeepCool CC560 V2 Black', brand: 'DeepCool', series: 'CC560', model: 'R-CC560-BKGAA4-G-2', price: 1290000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 370, maxCoolerHeightMm: 163, radiatorSupport: ['360mm', '240mm'], includedFans: 4, usbTypeC: false },
  { sku: 'CASE-DPC-MORPHEUS', name: 'Vỏ Case DeepCool MORPHEUS Black', brand: 'DeepCool', series: 'MORPHEUS', model: 'R-MORPHEUS-BKAPA1-G-1', price: 4290000, caseType: 'Full-Tower E-ATX', supportedMotherboards: ['E-ATX', 'ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 480, maxCoolerHeightMm: 195, radiatorSupport: ['420mm', '360mm', '280mm', '240mm'], includedFans: 3, usbTypeC: true },
  { sku: 'CASE-DPC-CH160-B', name: 'Vỏ Case DeepCool CH160 Mini-ITX Black', brand: 'DeepCool', series: 'CH160', model: 'R-CH160-BKNGI0-G-1', price: 1290000, caseType: 'Mini-ITX', supportedMotherboards: ['Mini-ITX'], maxGpuLengthMm: 305, maxCoolerHeightMm: 172, radiatorSupport: ['120mm'], includedFans: 0, usbTypeC: true },
  { sku: 'CASE-DPC-MATREXX55-V3', name: 'Vỏ Case DeepCool MATREXX 55 MESH ADD-RGB 4F', brand: 'DeepCool', series: 'MATREXX', model: 'DP-ATX-MATREXX55-MESH-AR-4F', price: 1490000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['E-ATX', 'ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 370, maxCoolerHeightMm: 165, radiatorSupport: ['360mm', '280mm', '240mm'], includedFans: 4, usbTypeC: false },

  // COOLER MASTER (6 models)
  { sku: 'CASE-CLM-NR200P-B', name: 'Vỏ Case Cooler Master MasterBox NR200P Black (Mini-ITX)', brand: 'Cooler Master', series: 'MasterBox NR200P', model: 'MCB-NR200P-KGNN-S00', price: 2290000, caseType: 'Mini-ITX', supportedMotherboards: ['Mini-ITX'], maxGpuLengthMm: 330, maxCoolerHeightMm: 155, radiatorSupport: ['280mm', '240mm'], includedFans: 2, usbTypeC: false },
  { sku: 'CASE-CLM-Q300L-V2', name: 'Vỏ Case Cooler Master MasterBox Q300L V2 (mATX)', brand: 'Cooler Master', series: 'Q300L', model: 'Q300LV2-KGNN-S00', price: 1190000, caseType: 'Micro-ATX', supportedMotherboards: ['mATX', 'Mini-ITX'], maxGpuLengthMm: 360, maxCoolerHeightMm: 159, radiatorSupport: ['240mm'], includedFans: 1, usbTypeC: true },
  { sku: 'CASE-CLM-TD300-MESH', name: 'Vỏ Case Cooler Master MasterBox TD300 Mesh Black', brand: 'Cooler Master', series: 'TD300', model: 'TD300-KGNN-S00', price: 1690000, caseType: 'Micro-ATX', supportedMotherboards: ['mATX', 'Mini-ITX'], maxGpuLengthMm: 344, maxCoolerHeightMm: 166, radiatorSupport: ['280mm', '240mm'], includedFans: 2, usbTypeC: false },
  { sku: 'CASE-CLM-TD500-V2', name: 'Vỏ Case Cooler Master MasterBox TD500 Mesh V2 Black', brand: 'Cooler Master', series: 'TD500', model: 'TD500V2-KGNN-S00', price: 2490000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['E-ATX', 'ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 410, maxCoolerHeightMm: 165, radiatorSupport: ['360mm', '280mm', '240mm'], includedFans: 3, usbTypeC: true },
  { sku: 'CASE-CLM-CMP520', name: 'Vỏ Case Cooler Master CMP 520 ARGB Black', brand: 'Cooler Master', series: 'CMP', model: 'CP520-KGNN-S00', price: 1650000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 350, maxCoolerHeightMm: 161, radiatorSupport: ['280mm', '240mm'], includedFans: 3, usbTypeC: false },
  { sku: 'CASE-CLM-HAF700-EVO', name: 'Vỏ Case Cooler Master HAF 700 EVO', brand: 'Cooler Master', series: 'HAF', model: 'H700E-IGNN-S00', price: 9990000, caseType: 'Full-Tower E-ATX', supportedMotherboards: ['E-ATX', 'ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 490, maxCoolerHeightMm: 166, radiatorSupport: ['420mm', '360mm', '280mm', '240mm'], includedFans: 5, usbTypeC: true },

  // XIGMATEK (5 models)
  { sku: 'CASE-XIG-NYX-AIR', name: 'Vỏ Case Xigmatek NYX AIR 3F Black (mATX)', brand: 'Xigmatek', series: 'NYX', model: 'EN42685', price: 690000, caseType: 'Micro-ATX', supportedMotherboards: ['mATX', 'Mini-ITX'], maxGpuLengthMm: 280, maxCoolerHeightMm: 160, radiatorSupport: ['240mm'], includedFans: 3, usbTypeC: false },
  { sku: 'CASE-XIG-PANO-M', name: 'Vỏ Case Xigmatek PANO M Nano 3GF Black (mATX)', brand: 'Xigmatek', series: 'PANO', model: 'EN43217', price: 990000, caseType: 'Micro-ATX', supportedMotherboards: ['mATX', 'Mini-ITX'], maxGpuLengthMm: 330, maxCoolerHeightMm: 160, radiatorSupport: ['240mm'], includedFans: 3, usbTypeC: false },
  { sku: 'CASE-XIG-PANO-W', name: 'Vỏ Case Xigmatek PANO M Nano 3GF White (mATX)', brand: 'Xigmatek', series: 'PANO', model: 'EN43224', price: 1050000, caseType: 'Micro-ATX', supportedMotherboards: ['mATX', 'Mini-ITX'], maxGpuLengthMm: 330, maxCoolerHeightMm: 160, radiatorSupport: ['240mm'], includedFans: 3, usbTypeC: false },
  { sku: 'CASE-XIG-CUBI-M', name: 'Vỏ Case Xigmatek CUBI M Black (mATX)', brand: 'Xigmatek', series: 'CUBI', model: 'EN42258', price: 1190000, caseType: 'Micro-ATX', supportedMotherboards: ['mATX', 'Mini-ITX'], maxGpuLengthMm: 355, maxCoolerHeightMm: 165, radiatorSupport: ['240mm'], includedFans: 0, usbTypeC: true },
  { sku: 'CASE-XIG-AQUA-M', name: 'Vỏ Case Xigmatek AQUA M Ultra Black', brand: 'Xigmatek', series: 'AQUA', model: 'EN43300', price: 1490000, caseType: 'Micro-ATX', supportedMotherboards: ['mATX', 'Mini-ITX'], maxGpuLengthMm: 410, maxCoolerHeightMm: 160, radiatorSupport: ['360mm', '240mm'], includedFans: 0, usbTypeC: true },

  // THERMALTAKE, ANTEC, ASUS, MSI (17 models)
  { sku: 'CASE-TMT-TOWER100-B', name: 'Vỏ Case Thermaltake The Tower 100 Black (Mini-ITX)', brand: 'Thermaltake', series: 'The Tower', model: 'CA-1R3-00S1WN-00', price: 2490000, caseType: 'Mini-ITX', supportedMotherboards: ['Mini-ITX'], maxGpuLengthMm: 330, maxCoolerHeightMm: 190, radiatorSupport: ['120mm'], includedFans: 2, usbTypeC: true },
  { sku: 'CASE-TMT-TOWER300-B', name: 'Vỏ Case Thermaltake The Tower 300 Black (mATX)', brand: 'Thermaltake', series: 'The Tower', model: 'CA-1Y4-00S1WN-00', price: 3690000, caseType: 'Micro-ATX', supportedMotherboards: ['mATX', 'Mini-ITX'], maxGpuLengthMm: 400, maxCoolerHeightMm: 210, radiatorSupport: ['420mm', '360mm', '280mm'], includedFans: 2, usbTypeC: true },
  { sku: 'CASE-TMT-CERES300', name: 'Vỏ Case Thermaltake Ceres 300 TG ARGB Black', brand: 'Thermaltake', series: 'Ceres', model: 'CA-1Y2-00M1WN-00', price: 2590000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['E-ATX', 'ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 370, maxCoolerHeightMm: 185, radiatorSupport: ['360mm', '280mm', '240mm'], includedFans: 3, usbTypeC: true },
  { sku: 'CASE-TMT-VIEW270', name: 'Vỏ Case Thermaltake View 270 TG ARGB Black', brand: 'Thermaltake', series: 'View', model: 'CA-1Y7-00M1WN-00', price: 1990000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['E-ATX', 'ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 420, maxCoolerHeightMm: 180, radiatorSupport: ['360mm', '240mm'], includedFans: 1, usbTypeC: true },
  { sku: 'CASE-ANT-CX200M', name: 'Vỏ Case Antec CX200M RGB Elite Black (mATX)', brand: 'Antec', series: 'CX200M', model: '0-761345-10045-8', price: 1190000, caseType: 'Micro-ATX', supportedMotherboards: ['mATX', 'Mini-ITX'], maxGpuLengthMm: 330, maxCoolerHeightMm: 164, radiatorSupport: ['240mm'], includedFans: 5, usbTypeC: false },
  { sku: 'CASE-ANT-C5-ARGB', name: 'Vỏ Case Antec C5 ARGB Black', brand: 'Antec', series: 'Constellation', model: '0-761345-10033-5', price: 2790000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 410, maxCoolerHeightMm: 160, radiatorSupport: ['360mm', '280mm', '240mm'], includedFans: 7, usbTypeC: true },
  { sku: 'CASE-ANT-C8-B', name: 'Vỏ Case Antec C8 Black (Dual Chamber)', brand: 'Antec', series: 'Constellation', model: '0-761345-10018-2', price: 2990000, caseType: 'Full-Tower E-ATX', supportedMotherboards: ['E-ATX', 'ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 440, maxCoolerHeightMm: 175, radiatorSupport: ['360mm', '280mm', '240mm'], includedFans: 0, usbTypeC: true },
  { sku: 'CASE-ANT-FLUX-PRO', name: 'Vỏ Case Antec FLUX PRO Black', brand: 'Antec', series: 'FLUX', model: '0-761345-10148-6', price: 4290000, caseType: 'Full-Tower E-ATX', supportedMotherboards: ['E-ATX', 'ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 450, maxCoolerHeightMm: 190, radiatorSupport: ['420mm', '360mm', '280mm'], includedFans: 6, usbTypeC: true },
  { sku: 'CASE-ASU-AP201-B', name: 'Vỏ Case ASUS Prime AP201 Mesh Black (mATX)', brand: 'ASUS', series: 'Prime', model: 'AP201/BLK/MESH', price: 1990000, caseType: 'Micro-ATX', supportedMotherboards: ['mATX', 'Mini-ITX'], maxGpuLengthMm: 338, maxCoolerHeightMm: 170, radiatorSupport: ['360mm', '280mm', '240mm'], includedFans: 1, usbTypeC: true },
  { sku: 'CASE-ASU-AP201-W', name: 'Vỏ Case ASUS Prime AP201 Tempered Glass White (mATX)', brand: 'ASUS', series: 'Prime', model: 'AP201/WHT/TG', price: 2190000, caseType: 'Micro-ATX', supportedMotherboards: ['mATX', 'Mini-ITX'], maxGpuLengthMm: 338, maxCoolerHeightMm: 170, radiatorSupport: ['360mm', '280mm', '240mm'], includedFans: 1, usbTypeC: true },
  { sku: 'CASE-ASU-TUF-GT301', name: 'Vỏ Case ASUS TUF Gaming GT301 Black', brand: 'ASUS', series: 'TUF Gaming', model: 'GT301', price: 2190000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 320, maxCoolerHeightMm: 160, radiatorSupport: ['360mm', '280mm', '240mm'], includedFans: 4, usbTypeC: false },
  { sku: 'CASE-ASU-TUF-GT302', name: 'Vỏ Case ASUS TUF Gaming GT302 ARGB Black', brand: 'ASUS', series: 'TUF Gaming', model: 'GT302 ARGB', price: 3690000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['E-ATX', 'ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 407, maxCoolerHeightMm: 165, radiatorSupport: ['360mm', '280mm', '240mm'], includedFans: 4, usbTypeC: true },
  { sku: 'CASE-ASU-TUF-GT502', name: 'Vỏ Case ASUS TUF Gaming GT502 Dual Chamber Black', brand: 'ASUS', series: 'TUF Gaming', model: 'GT502', price: 3990000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 400, maxCoolerHeightMm: 163, radiatorSupport: ['360mm', '280mm', '240mm'], includedFans: 0, usbTypeC: true },
  { sku: 'CASE-ASU-ROG-HELIOS', name: 'Vỏ Case ASUS ROG Strix Helios GX601', brand: 'ASUS', series: 'ROG Strix', model: 'GX601', price: 7990000, caseType: 'Full-Tower E-ATX', supportedMotherboards: ['E-ATX', 'ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 450, maxCoolerHeightMm: 190, radiatorSupport: ['420mm', '360mm', '280mm', '240mm'], includedFans: 4, usbTypeC: true },
  { sku: 'CASE-MSI-M100A', name: 'Vỏ Case MSI MAG FORGE M100A (mATX)', brand: 'MSI', series: 'MAG FORGE', model: 'MAG FORGE M100A', price: 1090000, caseType: 'Micro-ATX', supportedMotherboards: ['mATX', 'Mini-ITX'], maxGpuLengthMm: 300, maxCoolerHeightMm: 160, radiatorSupport: ['240mm'], includedFans: 4, usbTypeC: false },
  { sku: 'CASE-MSI-112R', name: 'Vỏ Case MSI MAG FORGE 112R Black', brand: 'MSI', series: 'MAG FORGE', model: 'MAG FORGE 112R', price: 1490000, caseType: 'Mid-Tower ATX', supportedMotherboards: ['ATX', 'mATX', 'Mini-ITX'], maxGpuLengthMm: 330, maxCoolerHeightMm: 160, radiatorSupport: ['240mm'], includedFans: 4, usbTypeC: false },
  { sku: 'CASE-MSI-PANO-M100R', name: 'Vỏ Case MSI MAG PANO M100R PZ Black (mATX)', brand: 'MSI', series: 'MAG PANO', model: 'MAG PANO M100R PZ', price: 2490000, caseType: 'Micro-ATX', supportedMotherboards: ['mATX', 'Mini-ITX'], maxGpuLengthMm: 390, maxCoolerHeightMm: 175, radiatorSupport: ['360mm', '240mm'], includedFans: 4, usbTypeC: true }
];

export const casesSeed = RAW_CASES.map((c) =>
  buildCatalogItem({
    sku: c.sku,
    name: c.name,
    brand: c.brand,
    category: 'Case',
    model: c.model,
    series: c.series,
    price: c.price,
    warrantyMonths: 24,
    description: `${c.name} chuẩn ${c.caseType}, hỗ trợ mainboard ${c.supportedMotherboards.join('/')}, chiều dài VGA tối đa ${c.maxGpuLengthMm}mm, chiều cao tản khí tối đa ${c.maxCoolerHeightMm}mm, hỗ trợ tản nước ${c.radiatorSupport.join('/')}.`,
    tags: ['case', c.caseType.toLowerCase(), ...c.supportedMotherboards.map((m) => m.toLowerCase())],
    specifications: {
      caseType: c.caseType,
      supportedMotherboards: c.supportedMotherboards,
      maxGpuLengthMm: c.maxGpuLengthMm,
      maxCoolerHeightMm: c.maxCoolerHeightMm,
      radiatorSupport: c.radiatorSupport,
      fanSupport: 'Hỗ trợ nhiều vị trí quạt 120mm / 140mm',
      includedFans: c.includedFans,
      driveBays: '2x 3.5" HDD + 2x 2.5" SSD',
      frontIo: c.usbTypeC ? 'USB 3.2 Type-C + USB 3.0 + Audio' : 'USB 3.0 + USB 2.0 + Audio',
      usbTypeC: c.usbTypeC,
      sidePanel: 'Kính cường lực',
      dimensions: null,
      weightKg: null
    }
  })
);
