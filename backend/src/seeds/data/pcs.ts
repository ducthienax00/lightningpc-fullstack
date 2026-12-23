import { buildCatalogItem } from './helpers';
import { cpusSeed } from './cpus';
import { mainboardsSeed } from './mainboards';
import { ramsSeed } from './rams';
import { vgasSeed } from './vgas';
import { storagesSeed } from './storages';
import { psusSeed } from './psus';
import { casesSeed } from './cases';
import { coolersSeed } from './coolers';
import { evaluateCompatibilityV2 } from '../compatibility';

type PcSegment = 'office' | 'study_dev' | 'gaming_budget' | 'gaming_mid' | 'gaming_high' | 'workstation' | 'ai';

interface PcBlueprint {
  sku: string;
  name: string;
  brand: string;
  segment: PcSegment;
  price: number;
  cpuSku: string;
  mainboardSku: string;
  ramSku: string;
  vgaSku: string;
  storageSku: string;
  psuSku: string;
  caseSku: string;
  coolerSku: string;
  os?: string;
}

const bySku = (list: any[]) => new Map<string, any>(list.map((i) => [i.sku, i]));
const cpuMap = bySku(cpusSeed);
const mbMap = bySku(mainboardsSeed);
const ramMap = bySku(ramsSeed);
const vgaMap = bySku(vgasSeed);
const ssdMap = bySku(storagesSeed);
const psuMap = bySku(psusSeed);
const caseMap = bySku(casesSeed);
const coolerMap = bySku(coolersSeed);

const RAW_PCS: PcBlueprint[] = [
  // 1. PC VĂN PHÒNG (6 mẫu)
  { sku: 'PC-OFF-10105', name: 'PC Văn Phòng Lightning Office i3-10105 / 8GB / 240GB SSD', brand: 'LightningPC', segment: 'office', price: 6990000, cpuSku: 'CPU-INT-10105', mainboardSku: 'MB-ASU-H510ME', ramSku: 'RAM-KGF-8G32D4', vgaSku: 'VGA-ASU-3050-6G', storageSku: 'SSD-KNG-A400-240', psuSku: 'PSU-CRS-CV450', caseSku: 'CASE-XIG-NYX-AIR', coolerSku: 'CLR-IDC-SE214XT' },
  { sku: 'PC-OFF-12100', name: 'PC Văn Phòng Lightning Office Pro i3-12100 / 16GB / 500GB NVMe', brand: 'LightningPC', segment: 'office', price: 9490000, cpuSku: 'CPU-INT-12100', mainboardSku: 'MB-ASU-H610MK-D4', ramSku: 'RAM-KGF-16G32D4-2', vgaSku: 'VGA-ASU-3050-6G', storageSku: 'SSD-WD-SN580-500', psuSku: 'PSU-DPC-PF450', caseSku: 'CASE-DPC-MACUBE110-B', coolerSku: 'CLR-DPC-AG400' },
  { sku: 'PC-OFF-3200G', name: 'PC Văn Phòng AMD Ryzen 3 3200G / 8GB / 250GB SSD', brand: 'LightningPC', segment: 'office', price: 6490000, cpuSku: 'CPU-AMD-3200G', mainboardSku: 'MB-ASU-A520MK', ramSku: 'RAM-GSK-AEG-8G30D4', vgaSku: 'VGA-ASU-3050-6G', storageSku: 'SSD-CRU-BX500-240', psuSku: 'PSU-DPC-PF450', caseSku: 'CASE-XIG-NYX-AIR', coolerSku: 'CLR-IDC-SE214XT' },
  { sku: 'PC-OFF-5600G', name: 'PC Văn Phòng Đa Nhiệm Ryzen 5 5600G / 16GB / 512GB NVMe', brand: 'LightningPC', segment: 'office', price: 8990000, cpuSku: 'CPU-AMD-5600G', mainboardSku: 'MB-MSI-A520M-APRO', ramSku: 'RAM-CRS-LPX-16G32D4', vgaSku: 'VGA-MSI-3050-6G', storageSku: 'SSD-LEX-NM620-512', psuSku: 'PSU-CRS-CV450', caseSku: 'CASE-CLM-Q300L-V2', coolerSku: 'CLR-THR-AX120-SE' },
  { sku: 'PC-OFF-8500G', name: 'PC Văn Phòng Hiện Đại Ryzen 5 8500G / 16GB DDR5 / 500GB NVMe', brand: 'LightningPC', segment: 'office', price: 11490000, cpuSku: 'CPU-AMD-8500G', mainboardSku: 'MB-ASU-PRIME-A620MK', ramSku: 'RAM-KGF-16G56D5', vgaSku: 'VGA-ASU-3050-6G', storageSku: 'SSD-KNG-NV2-500', psuSku: 'PSU-CLM-MWE450', caseSku: 'CASE-ASU-AP201-B', coolerSku: 'CLR-DPC-AK400' },
  { sku: 'PC-OFF-13500', name: 'PC Doanh Nghiệp Intel Core i5-13500 / 16GB DDR5 / 1TB NVMe', brand: 'LightningPC', segment: 'office', price: 14990000, cpuSku: 'CPU-INT-13500', mainboardSku: 'MB-ASU-B760M-A-D5', ramSku: 'RAM-KGF-16G56D5', vgaSku: 'VGA-ASU-3050-6G', storageSku: 'SSD-WD-SN580-1T', psuSku: 'PSU-CRS-CX550', caseSku: 'CASE-ASU-AP201-W', coolerSku: 'CLR-DPC-AK400' },

  // 2. PC HỌC TẬP & LẬP TRÌNH (6 mẫu)
  { sku: 'PC-DEV-12400F', name: 'PC Lập Trình Fullstack i5-12400F / 16GB / RTX 3050 6GB', brand: 'LightningPC', segment: 'study_dev', price: 12990000, cpuSku: 'CPU-INT-12400F', mainboardSku: 'MB-MSI-B760M-P-D4', ramSku: 'RAM-KGF-16G32D4-2', vgaSku: 'VGA-MSI-3050-6G', storageSku: 'SSD-WD-SN580-1T', psuSku: 'PSU-MSI-A550BN', caseSku: 'CASE-MNT-AIR100-B', coolerSku: 'CLR-THR-AX120-SE' },
  { sku: 'PC-DEV-5600X', name: 'PC Lập Trình & Học Tập Ryzen 5 5600X / 32GB / RX 6600', brand: 'LightningPC', segment: 'study_dev', price: 14990000, cpuSku: 'CPU-AMD-5600X', mainboardSku: 'MB-MSI-B550M-PROVDH', ramSku: 'RAM-CRS-LPX-32G32D4', vgaSku: 'VGA-SAP-RX6600-8G', storageSku: 'SSD-KNG-NV2-1T', psuSku: 'PSU-CRS-CX550', caseSku: 'CASE-DPC-CH370-B', coolerSku: 'CLR-DPC-AK400' },
  { sku: 'PC-DEV-13400F', name: 'PC Dev & Docker Pro i5-13400F / 32GB DDR5 / RTX 3060 12GB', brand: 'LightningPC', segment: 'study_dev', price: 19490000, cpuSku: 'CPU-INT-13400F', mainboardSku: 'MB-MSI-MAG-B760M-D5', ramSku: 'RAM-CRS-VNG-32G56D5', vgaSku: 'VGA-GIG-3060-12G', storageSku: 'SSD-SAM-990EVO-1T', psuSku: 'PSU-CRS-CX650', caseSku: 'CASE-NZXT-H5FLOW-B', coolerSku: 'CLR-THR-PA120-SE' },
  { sku: 'PC-DEV-8700G', name: 'PC Lập Trình Nhỏ Gọn Ryzen 7 8700G / 32GB DDR5 / 1TB Gen4', brand: 'LightningPC', segment: 'study_dev', price: 18490000, cpuSku: 'CPU-AMD-8700G', mainboardSku: 'MB-ASR-B650M-PRO-RS', ramSku: 'RAM-GSK-X5-32G60D5', vgaSku: 'VGA-ASU-3050-6G', storageSku: 'SSD-KNG-KC3000-1T', psuSku: 'PSU-CRS-CX650', caseSku: 'CASE-LNL-A3-MATX-B', coolerSku: 'CLR-DPC-AK400-DGT' },
  { sku: 'PC-DEV-14500', name: 'PC Kỹ Sư Phần Mềm i5-14500 / 32GB DDR5 / RTX 4060 8GB', brand: 'LightningPC', segment: 'study_dev', price: 22990000, cpuSku: 'CPU-INT-14500', mainboardSku: 'MB-GIG-B760M-AORUS-D5', ramSku: 'RAM-KGF-32G60D5', vgaSku: 'VGA-GIG-4060-EAGLE', storageSku: 'SSD-WD-SN850X-1T', psuSku: 'PSU-MSI-A650BN', caseSku: 'CASE-CRS-4000D-B', coolerSku: 'CLR-THR-PA120-SE' },
  { sku: 'PC-DEV-7700X', name: 'PC DevOps & Build Linux Ryzen 7 7700X / 64GB DDR5 / 2TB Gen4', brand: 'LightningPC', segment: 'study_dev', price: 28990000, cpuSku: 'CPU-AMD-7700X', mainboardSku: 'MB-MSI-MAG-B650-TOM', ramSku: 'RAM-CRS-VNG-64G56D5', vgaSku: 'VGA-MSI-4060-VENTUS', storageSku: 'SSD-LEX-NM790-2T', psuSku: 'PSU-CRS-RM750E', caseSku: 'CASE-NZXT-H5FLOW-B', coolerSku: 'CLR-DPC-AK620' },

  // 3. PC GAMING PHỔ THÔNG (9 mẫu)
  { sku: 'PC-GM-B1', name: 'PC Gaming Esports i3-12100F / 16GB / RTX 3050 6GB', brand: 'LightningPC', segment: 'gaming_budget', price: 10990000, cpuSku: 'CPU-INT-12100F', mainboardSku: 'MB-ASU-H610MK-D4', ramSku: 'RAM-KGF-16G32D4-2', vgaSku: 'VGA-MSI-3050-6G', storageSku: 'SSD-LEX-NM620-512', psuSku: 'PSU-MSI-A550BN', caseSku: 'CASE-XIG-PANO-M', coolerSku: 'CLR-IDC-SE214XT' },
  { sku: 'PC-GM-B2', name: 'PC Gaming National i5-12400F / 16GB / RTX 3060 12GB', brand: 'LightningPC', segment: 'gaming_budget', price: 14990000, cpuSku: 'CPU-INT-12400F', mainboardSku: 'MB-ASU-B760MK-D4', ramSku: 'RAM-CRS-LPX-16G32D4', vgaSku: 'VGA-GIG-3060-12G', storageSku: 'SSD-KNG-NV2-500', psuSku: 'PSU-CRS-CX650', caseSku: 'CASE-MNT-AIR100-B', coolerSku: 'CLR-THR-AX120-ARGB' },
  { sku: 'PC-GM-B3', name: 'PC Gaming White i5-12400F / 16GB / RTX 4060 White', brand: 'LightningPC', segment: 'gaming_budget', price: 16490000, cpuSku: 'CPU-INT-12400F', mainboardSku: 'MB-MSI-B760M-BOMB-D4', ramSku: 'RAM-TMG-DLT-16G32D4', vgaSku: 'VGA-ASU-4060-DUALW', storageSku: 'SSD-WD-SN580-1T', psuSku: 'PSU-MSI-A650BN', caseSku: 'CASE-MNT-AIR100-W', coolerSku: 'CLR-THR-PA120-ARGB-W' },
  { sku: 'PC-GM-B4', name: 'PC Gaming AMD Ryzen 5 5500 / 16GB / RX 6600 8GB', brand: 'LightningPC', segment: 'gaming_budget', price: 11990000, cpuSku: 'CPU-AMD-5500', mainboardSku: 'MB-GIG-A520MK-V2', ramSku: 'RAM-GSK-RIP-16G32D4', vgaSku: 'VGA-SAP-RX6600-8G', storageSku: 'SSD-TMG-MP33-512', psuSku: 'PSU-DPC-PK550D', caseSku: 'CASE-XIG-PANO-M', coolerSku: 'CLR-IDC-SE214XT' },
  { sku: 'PC-GM-B5', name: 'PC Gaming AMD Ryzen 5 5600 / 16GB / RX 7600 8GB', brand: 'LightningPC', segment: 'gaming_budget', price: 14490000, cpuSku: 'CPU-AMD-5600', mainboardSku: 'MB-GIG-B550M-DS3H', ramSku: 'RAM-KGF-16G32D4-RGB', vgaSku: 'VGA-SAP-RX7600-8G', storageSku: 'SSD-KNG-NV2-1T', psuSku: 'PSU-CRS-CX650', caseSku: 'CASE-ANT-CX200M', coolerSku: 'CLR-DPC-AG400' },
  { sku: 'PC-GM-B6', name: 'PC Gaming Intel Core i3-14100F / 16GB / RTX 4060 8GB', brand: 'LightningPC', segment: 'gaming_budget', price: 15290000, cpuSku: 'CPU-INT-14100F', mainboardSku: 'MB-GIG-H610MK-D4', ramSku: 'RAM-KGF-16G32D4-2', vgaSku: 'VGA-ZOT-4060-TWIN', storageSku: 'SSD-WD-SN580-500', psuSku: 'PSU-MSI-A550BN', caseSku: 'CASE-MSI-M100A', coolerSku: 'CLR-THR-AX120-SE' },
  { sku: 'PC-GM-B7', name: 'PC Gaming Ryzen 5 7500F / 32GB DDR5 / RTX 4060 8GB', brand: 'LightningPC', segment: 'gaming_budget', price: 19490000, cpuSku: 'CPU-AMD-7500F', mainboardSku: 'MB-MSI-PRO-B650M-P', ramSku: 'RAM-GSK-S5-32G56D5', vgaSku: 'VGA-MSI-4060-VENTUS', storageSku: 'SSD-KNG-NV3-1T', psuSku: 'PSU-CRS-CX650', caseSku: 'CASE-MNT-AIR100-B', coolerSku: 'CLR-DPC-AK400' },
  { sku: 'PC-GM-B8', name: 'PC Gaming i5-13400F / 16GB / RTX 4060 Ti 8GB', brand: 'LightningPC', segment: 'gaming_budget', price: 21490000, cpuSku: 'CPU-INT-13400F', mainboardSku: 'MB-ASU-TUF-B760M-D4', ramSku: 'RAM-CRS-RGB-16G32D4', vgaSku: 'VGA-MSI-4060TI-GX8G', storageSku: 'SSD-WD-SN770-1T', psuSku: 'PSU-MSI-A650BN', caseSku: 'CASE-DPC-CC560-V2', coolerSku: 'CLR-THR-PA120-SE' },
  { sku: 'PC-GM-B9', name: 'PC Gaming i5-14400F / 32GB DDR5 / RTX 5060 8GB GDDR7', brand: 'LightningPC', segment: 'gaming_budget', price: 22990000, cpuSku: 'CPU-INT-14400F', mainboardSku: 'MB-GIG-B760MGX-D5', ramSku: 'RAM-KGF-32G60D5-RGB', vgaSku: 'VGA-ASU-5060-DUAL', storageSku: 'SSD-SAM-990EVO-1T', psuSku: 'PSU-MSI-A650BN', caseSku: 'CASE-MNT-XR-W', coolerSku: 'CLR-DPC-AK400-DGT' },

  // 4. PC GAMING TẦM TRUNG (9 mẫu)
  { sku: 'PC-GM-M1', name: 'PC Gaming 2K i5-14400F / 32GB DDR5 / RTX 4070 SUPER 12GB', brand: 'LightningPC', segment: 'gaming_mid', price: 32990000, cpuSku: 'CPU-INT-14400F', mainboardSku: 'MB-ASU-TUF-B760M-D5', ramSku: 'RAM-CRS-VRGB-32G60D5-B', vgaSku: 'VGA-ASU-4070S-DUAL', storageSku: 'SSD-SAM-990PRO-1T', psuSku: 'PSU-MSI-A750GL', caseSku: 'CASE-NZXT-H5FLOW-B', coolerSku: 'CLR-THR-PS120-SE' },
  { sku: 'PC-GM-M2', name: 'PC Gaming 2K Ryzen 5 7600X / 32GB DDR5 / RX 7800 XT 16GB', brand: 'LightningPC', segment: 'gaming_mid', price: 29990000, cpuSku: 'CPU-AMD-7600X', mainboardSku: 'MB-ASU-TUF-B650M-E', ramSku: 'RAM-GSK-Z5N-32G60D5', vgaSku: 'VGA-ASU-RX7800XT-TUF', storageSku: 'SSD-WD-SN850X-1T', psuSku: 'PSU-CRS-RM750E', caseSku: 'CASE-CRS-4000D-B', coolerSku: 'CLR-DPC-LE520' },
  { sku: 'PC-GM-M3', name: 'PC Gaming White Build i5-14600K / 32GB DDR5 / RTX 4070 SUPER AERO', brand: 'LightningPC', segment: 'gaming_mid', price: 37990000, cpuSku: 'CPU-INT-14600K', mainboardSku: 'MB-ASU-ROG-B760A-D5', ramSku: 'RAM-CRS-VRGB-32G60D5-W', vgaSku: 'VGA-GIG-4070S-AERO', storageSku: 'SSD-KNG-KC3000-1T', psuSku: 'PSU-ASU-TUF750G', caseSku: 'CASE-NZXT-H6FLOW-W', coolerSku: 'CLR-NZXT-KRK240-RGB' },
  { sku: 'PC-GM-M4', name: 'PC Gaming Esports Ryzen 7 5700X3D / 32GB / RTX 4070 SUPER', brand: 'LightningPC', segment: 'gaming_mid', price: 31990000, cpuSku: 'CPU-AMD-5700X3D', mainboardSku: 'MB-ASU-TUF-B550M', ramSku: 'RAM-KGF-32G36D4-RGB', vgaSku: 'VGA-MSI-4070S-GX', storageSku: 'SSD-WD-SN850X-1T', psuSku: 'PSU-CRS-RM750E', caseSku: 'CASE-LNL-LANC216-B', coolerSku: 'CLR-THR-PA120-SE' },
  { sku: 'PC-GM-M5', name: 'PC Gaming Next-Gen Ryzen 5 9600X / 32GB DDR5 / RTX 5070 12GB', brand: 'LightningPC', segment: 'gaming_mid', price: 36990000, cpuSku: 'CPU-AMD-9600X', mainboardSku: 'MB-ASU-TUF-B850M', ramSku: 'RAM-GSK-Z5N-32G60D5', vgaSku: 'VGA-ASU-5070-PRIME', storageSku: 'SSD-SAM-990PRO-1T', psuSku: 'PSU-MSI-A750GL', caseSku: 'CASE-MNT-AIR903-MAX', coolerSku: 'CLR-DPC-AK620-DGT' },
  { sku: 'PC-GM-M6', name: 'PC Gaming Core Ultra 5 245K / 32GB DDR5 / RTX 5070 12GB', brand: 'LightningPC', segment: 'gaming_mid', price: 38990000, cpuSku: 'CPU-INT-U5-245K', mainboardSku: 'MB-ASU-TUF-B860M', ramSku: 'RAM-KGF-32G60D5-RGB', vgaSku: 'VGA-MSI-5070-GX', storageSku: 'SSD-WD-SN850X-1T', psuSku: 'PSU-ASU-TUF750G', caseSku: 'CASE-ASU-TUF-GT302', coolerSku: 'CLR-ARC-LF3-360' },
  { sku: 'PC-GM-M7', name: 'PC Gaming Radeon RX 9070 XT / Ryzen 7 9700X / 32GB DDR5', brand: 'LightningPC', segment: 'gaming_mid', price: 41990000, cpuSku: 'CPU-AMD-9700X', mainboardSku: 'MB-MSI-MAG-B850-TOM', ramSku: 'RAM-ADT-LNC-32G60D5-B', vgaSku: 'VGA-ASU-RX9070XT-TUF', storageSku: 'SSD-LEX-NM790-2T', psuSku: 'PSU-SSN-GX850', caseSku: 'CASE-LNL-LANC216-B', coolerSku: 'CLR-ARC-LF3-360' },
  { sku: 'PC-GM-M8', name: 'PC Gaming i5-14600KF / 32GB DDR5 / RTX 4070 Ti SUPER 16GB', brand: 'LightningPC', segment: 'gaming_mid', price: 42990000, cpuSku: 'CPU-INT-14600KF', mainboardSku: 'MB-GIG-Z790-AORUS-D5', ramSku: 'RAM-KGF-32G60D5-RGB', vgaSku: 'VGA-GIG-4070TIS-GOC', storageSku: 'SSD-SAM-990PRO-1T', psuSku: 'PSU-CRS-RM850E', caseSku: 'CASE-NZXT-H7FLOW-B', coolerSku: 'CLR-DPC-LS720' },
  { sku: 'PC-GM-M9', name: 'PC Gaming Ryzen 7 7800X3D / 32GB DDR5 / RTX 4070 Ti SUPER', brand: 'LightningPC', segment: 'gaming_mid', price: 46990000, cpuSku: 'CPU-AMD-7800X3D', mainboardSku: 'MB-MSI-MAG-B650-TOM', ramSku: 'RAM-GSK-Z5N-32G60D5', vgaSku: 'VGA-ASU-4070TIS-TUF', storageSku: 'SSD-WD-SN850X-2T', psuSku: 'PSU-CRS-RM850E', caseSku: 'CASE-LNL-O11D-EVO-B', coolerSku: 'CLR-LNL-GA2-TRIN360' },

  // 5. PC GAMING CAO CẤP (6 mẫu)
  { sku: 'PC-GM-H1', name: 'PC Gaming 4K Ryzen 7 7800X3D / 32GB DDR5 / RTX 4080 SUPER', brand: 'LightningPC', segment: 'gaming_high', price: 58990000, cpuSku: 'CPU-AMD-7800X3D', mainboardSku: 'MB-ASU-ROG-B650EF', ramSku: 'RAM-GSK-Z5N-32G60D5', vgaSku: 'VGA-MSI-4080S-SUP', storageSku: 'SSD-SAM-990PRO-2T', psuSku: 'PSU-MSI-MPG-A850G', caseSku: 'CASE-NZXT-H9FLOW-B', coolerSku: 'CLR-NZXT-KRK360-RGB' },
  { sku: 'PC-GM-H2', name: 'PC Gaming 4K i7-14700K / 32GB DDR5 / RTX 5070 Ti 16GB', brand: 'LightningPC', segment: 'gaming_high', price: 54990000, cpuSku: 'CPU-INT-14700K', mainboardSku: 'MB-MSI-MAG-Z790-D5', ramSku: 'RAM-KGF-RNG-32G64D5', vgaSku: 'VGA-ASU-5070TI-TUF', storageSku: 'SSD-WD-SN850X-2T', psuSku: 'PSU-CRS-RM850E', caseSku: 'CASE-CRS-5000D-B', coolerSku: 'CLR-CRS-H150I-ELITE' },
  { sku: 'PC-GM-H3', name: 'PC Gaming Flagship Ryzen 7 9800X3D / 32GB DDR5 / RTX 5080', brand: 'LightningPC', segment: 'gaming_high', price: 72990000, cpuSku: 'CPU-AMD-9800X3D', mainboardSku: 'MB-MSI-MAG-X870-TOM', ramSku: 'RAM-CRS-DOM-32G60D5', vgaSku: 'VGA-MSI-5080-SUP', storageSku: 'SSD-SAM-990PRO-2T', psuSku: 'PSU-CRS-RM1000E', caseSku: 'CASE-LNL-O11D-EVO-B', coolerSku: 'CLR-LNL-GA2-LCD360' },
  { sku: 'PC-GM-H4', name: 'PC Gaming Ultra Core Ultra 7 265K / 64GB DDR5 / RTX 5080', brand: 'LightningPC', segment: 'gaming_high', price: 76990000, cpuSku: 'CPU-INT-U7-265K', mainboardSku: 'MB-ASU-ROG-Z890F', ramSku: 'RAM-KGF-64G60D5-RGB', vgaSku: 'VGA-ASU-5080-ROG', storageSku: 'SSD-CRU-T705-2T', psuSku: 'PSU-ASU-ROG-1000G', caseSku: 'CASE-ASU-TUF-GT502', coolerSku: 'CLR-ARC-LF3-360-ARGB' },
  { sku: 'PC-GM-H5', name: 'PC Gaming Ultimate Ryzen 7 9800X3D / 64GB DDR5 / RTX 5090 32GB', brand: 'LightningPC', segment: 'gaming_high', price: 118000000, cpuSku: 'CPU-AMD-9800X3D', mainboardSku: 'MB-ASU-ROG-X870E-HERO', ramSku: 'RAM-GSK-Z5N-64G60D5', vgaSku: 'VGA-ASU-5090-ASTRAL', storageSku: 'SSD-SAM-9100PRO-2T', psuSku: 'PSU-ASU-THOR1200', caseSku: 'CASE-ASU-ROG-HELIOS', coolerSku: 'CLR-NZXT-KRK-ELT360' },
  { sku: 'PC-GM-H6', name: 'PC Gaming Ultimate Core Ultra 9 285K / 64GB DDR5 / RTX 5090 32GB', brand: 'LightningPC', segment: 'gaming_high', price: 124000000, cpuSku: 'CPU-INT-U9-285K', mainboardSku: 'MB-ASU-MAX-Z890HERO', ramSku: 'RAM-CRS-DOM-64G64D5', vgaSku: 'VGA-MSI-5090-SUP', storageSku: 'SSD-CRU-T705-4T', psuSku: 'PSU-CRS-HX1200', caseSku: 'CASE-CRS-7000D-B', coolerSku: 'CLR-CRS-TITAN-360' },

  // 6. PC ĐỒ HỌA / WORKSTATION (5 mẫu)
  { sku: 'PC-WS-14700K', name: 'PC Đồ Họa 3D & Render i7-14700K / 64GB DDR5 / RTX 4070 Ti SUPER', brand: 'LightningPC', segment: 'workstation', price: 52990000, cpuSku: 'CPU-INT-14700K', mainboardSku: 'MB-ASU-TUF-Z790-D5', ramSku: 'RAM-CRS-VNG-64G56D5', vgaSku: 'VGA-ASU-4070TIS-TUF', storageSku: 'SSD-WD-SN850X-2T', psuSku: 'PSU-SSN-GX850', caseSku: 'CASE-CRS-5000D-B', coolerSku: 'CLR-ARC-LF3-360' },
  { sku: 'PC-WS-265K-ADA', name: 'PC Workstation CAD/BIM Core Ultra 7 265K / 64GB / RTX 4000 Ada 20GB', brand: 'LightningPC', segment: 'workstation', price: 69990000, cpuSku: 'CPU-INT-U7-265K', mainboardSku: 'MB-MSI-MAG-Z890', ramSku: 'RAM-TMG-CRT-64G60D5', vgaSku: 'VGA-PNY-RTX-4000ADA', storageSku: 'SSD-SAM-990PRO-2T', psuSku: 'PSU-SSN-GX850', caseSku: 'CASE-ANT-FLUX-PRO', coolerSku: 'CLR-NOC-NH-D15-G2' },
  { sku: 'PC-WS-7950X', name: 'PC Render Ryzen 9 7950X / 96GB DDR5 / RTX 4080 SUPER', brand: 'LightningPC', segment: 'workstation', price: 78990000, cpuSku: 'CPU-AMD-7950X', mainboardSku: 'MB-GIG-X870-AORUS-ELITE', ramSku: 'RAM-GSK-Z5-96G64D5', vgaSku: 'VGA-GIG-4080S-AORUS', storageSku: 'SSD-WD-SN850X-4T', psuSku: 'PSU-CRS-RM1000E', caseSku: 'CASE-CRS-7000D-B', coolerSku: 'CLR-ARC-LF3-420' },
  { sku: 'PC-WS-9950X', name: 'PC Workstation Ryzen 9 9950X / 96GB DDR5 / RTX 4090 24GB', brand: 'LightningPC', segment: 'workstation', price: 105000000, cpuSku: 'CPU-AMD-9950X', mainboardSku: 'MB-ASR-X870-STEEL', ramSku: 'RAM-CRS-VRGB-96G56D5', vgaSku: 'VGA-ASU-4090-TUF', storageSku: 'SSD-SAM-990PRO-4T', psuSku: 'PSU-SSN-PX1000', caseSku: 'CASE-ANT-FLUX-PRO', coolerSku: 'CLR-ARC-LF3-420' },
  { sku: 'PC-WS-14900K', name: 'PC Dựng Phim 8K i9-14900K / 64GB DDR5 / RTX 4090 24GB', brand: 'LightningPC', segment: 'workstation', price: 98000000, cpuSku: 'CPU-INT-14900K', mainboardSku: 'MB-MSI-MPG-Z790C-D5', ramSku: 'RAM-CRS-DOM-64G64D5', vgaSku: 'VGA-MSI-4090-SUP', storageSku: 'SSD-KNG-FURY-2T', psuSku: 'PSU-SSN-PX1000', caseSku: 'CASE-DPC-MORPHEUS', coolerSku: 'CLR-ARC-LF3-420' },

  // 7. PC AI / LLM TRAINING & INFERENCE (4 mẫu)
  { sku: 'PC-AI-LOCAL-4090', name: 'PC AI Deep Learning Starter i9-14900K / 64GB / RTX 4090 24GB', brand: 'LightningPC', segment: 'ai', price: 94990000, cpuSku: 'CPU-INT-14900K', mainboardSku: 'MB-ASU-ROG-Z790F-D5', ramSku: 'RAM-KGF-64G60D5-RGB', vgaSku: 'VGA-ASU-4090-TUF', storageSku: 'SSD-SAM-990PRO-4T', psuSku: 'PSU-CRS-RM1000E', caseSku: 'CASE-CRS-5000D-B', coolerSku: 'CLR-ARC-LF3-360' },
  { sku: 'PC-AI-LLM-5090', name: 'PC AI & LLM Local Inference Ryzen 9 9950X / 96GB / RTX 5090 32GB', brand: 'LightningPC', segment: 'ai', price: 129000000, cpuSku: 'CPU-AMD-9950X', mainboardSku: 'MB-ASU-ROG-X870E-HERO', ramSku: 'RAM-GSK-Z5-96G64D5', vgaSku: 'VGA-ASU-5090-ASTRAL', storageSku: 'SSD-SAM-9100PRO-2T', psuSku: 'PSU-CRS-HX1200', caseSku: 'CASE-CRS-7000D-B', coolerSku: 'CLR-ARC-LF3-420' },
  { sku: 'PC-AI-ADA6000', name: 'PC AI Server Workstation Core Ultra 9 285K / 96GB / RTX 6000 Ada 48GB', brand: 'LightningPC', segment: 'ai', price: 235000000, cpuSku: 'CPU-INT-U9-285K', mainboardSku: 'MB-GIG-Z890-MASTER', ramSku: 'RAM-CRS-VRGB-96G56D5', vgaSku: 'VGA-PNY-RTX-6000ADA', storageSku: 'SSD-CRU-T705-4T', psuSku: 'PSU-SSN-PX1200', caseSku: 'CASE-ANT-FLUX-PRO', coolerSku: 'CLR-NOC-NH-D15-G2' },
  { sku: 'PC-AI-BLACKWELL96', name: 'PC AI Enterprise Blackwell Core Ultra 9 285K / 96GB / RTX PRO 6000 96GB', brand: 'LightningPC', segment: 'ai', price: 315000000, cpuSku: 'CPU-INT-U9-285K', mainboardSku: 'MB-ASU-MAX-Z890HERO', ramSku: 'RAM-CRS-VRGB-96G56D5', vgaSku: 'VGA-PNY-RTXPRO-6000', storageSku: 'SSD-CRS-MP700SE-4T', psuSku: 'PSU-ASU-THOR1600T', caseSku: 'CASE-CLM-HAF700-EVO', coolerSku: 'CLR-ARC-LF3-420' }
];

export const pcsSeed = RAW_PCS.map((p) => {
  const cpu = cpuMap.get(p.cpuSku);
  const mainboard = mbMap.get(p.mainboardSku);
  const ram = ramMap.get(p.ramSku);
  const vga = vgaMap.get(p.vgaSku);
  const storage = ssdMap.get(p.storageSku);
  const psu = psuMap.get(p.psuSku);
  const pcCase = caseMap.get(p.caseSku);
  const cooler = coolerMap.get(p.coolerSku);

  const compat = evaluateCompatibilityV2({ cpu, mainboard, ram, vga, storage, psu, case: pcCase, cooler });
  if (!compat.compatible) {
    throw new Error(`PC Seed "${p.sku}" không tương thích: ${compat.issues.join(' | ')}`);
  }

  return buildCatalogItem({
    sku: p.sku,
    name: p.name,
    brand: p.brand,
    category: 'PC',
    model: p.sku,
    series: p.segment.toUpperCase(),
    price: p.price,
    warrantyMonths: 36,
    description: `${p.name} — Cấu hình chuẩn: ${cpu?.name}, ${mainboard?.name}, ${ram?.name}, ${vga?.name}, ${storage?.name}, ${psu?.name}, ${pcCase?.name}. Công suất ước tính ~${compat.estimatedTdp}W.`,
    tags: ['pc', p.segment, cpu?.specifications?.socket?.toLowerCase() || ''],
    specifications: {
      segment: p.segment,
      cpu: cpu?.name || p.cpuSku,
      mainboard: mainboard?.name || p.mainboardSku,
      ram: ram?.name || p.ramSku,
      vga: vga?.name || p.vgaSku,
      storage: storage?.name || p.storageSku,
      psu: psu?.name || p.psuSku,
      case: pcCase?.name || p.caseSku,
      cooler: cooler?.name || p.coolerSku,
      operatingSystem: p.os || 'Windows 11 Home',
      totalWattage: psu?.specifications?.wattage || compat.recommendedPsuWatts,
      estimatedPowerConsumption: compat.estimatedTdp,
      componentRefs: {
        cpu: p.cpuSku.toLowerCase(),
        mainboard: p.mainboardSku.toLowerCase(),
        ram: p.ramSku.toLowerCase(),
        vga: p.vgaSku.toLowerCase(),
        storage: p.storageSku.toLowerCase(),
        psu: p.psuSku.toLowerCase(),
        case: p.caseSku.toLowerCase(),
        cooler: p.coolerSku.toLowerCase()
      }
    }
  });
});
