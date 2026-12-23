import { buildCatalogItem } from './helpers';

interface RamDef {
  sku: string;
  name: string;
  brand: string;
  series: string;
  model: string;
  price: number;
  memoryType: 'DDR4' | 'DDR5';
  capacityGb: number;
  modules: number;
  speedMhz: number;
  latency: string;
  voltage: string;
  rgb: boolean;
  xmp: boolean;
  expo: boolean;
}

const RAW_RAMS: RamDef[] = [
  // === DDR4 (30 models) ===
  { sku: 'RAM-KGF-8G32D4', name: 'RAM Kingston Fury Beast 8GB (1x8GB) DDR4 3200MHz', brand: 'Kingston', series: 'Fury Beast', model: 'KF432C16BB/8', price: 520000, memoryType: 'DDR4', capacityGb: 8, modules: 1, speedMhz: 3200, latency: 'CL16', voltage: '1.35V', rgb: false, xmp: true, expo: false },
  { sku: 'RAM-KGF-16G32D4-1', name: 'RAM Kingston Fury Beast 16GB (1x16GB) DDR4 3200MHz', brand: 'Kingston', series: 'Fury Beast', model: 'KF432C16BB1/16', price: 950000, memoryType: 'DDR4', capacityGb: 16, modules: 1, speedMhz: 3200, latency: 'CL16', voltage: '1.35V', rgb: false, xmp: true, expo: false },
  { sku: 'RAM-KGF-16G32D4-2', name: 'RAM Kingston Fury Beast 16GB (2x8GB) DDR4 3200MHz', brand: 'Kingston', series: 'Fury Beast', model: 'KF432C16BBK2/16', price: 1090000, memoryType: 'DDR4', capacityGb: 16, modules: 2, speedMhz: 3200, latency: 'CL16', voltage: '1.35V', rgb: false, xmp: true, expo: false },
  { sku: 'RAM-KGF-16G32D4-RGB', name: 'RAM Kingston Fury Beast RGB 16GB (2x8GB) DDR4 3200MHz', brand: 'Kingston', series: 'Fury Beast RGB', model: 'KF432C16BBAK2/16', price: 1290000, memoryType: 'DDR4', capacityGb: 16, modules: 2, speedMhz: 3200, latency: 'CL16', voltage: '1.35V', rgb: true, xmp: true, expo: false },
  { sku: 'RAM-KGF-32G32D4-2', name: 'RAM Kingston Fury Beast 32GB (2x16GB) DDR4 3200MHz', brand: 'Kingston', series: 'Fury Beast', model: 'KF432C16BB1K2/32', price: 1850000, memoryType: 'DDR4', capacityGb: 32, modules: 2, speedMhz: 3200, latency: 'CL16', voltage: '1.35V', rgb: false, xmp: true, expo: false },
  { sku: 'RAM-KGF-32G36D4-RGB', name: 'RAM Kingston Fury Beast RGB 32GB (2x16GB) DDR4 3600MHz', brand: 'Kingston', series: 'Fury Beast RGB', model: 'KF436C18BBAK2/32', price: 2290000, memoryType: 'DDR4', capacityGb: 32, modules: 2, speedMhz: 3600, latency: 'CL18', voltage: '1.35V', rgb: true, xmp: true, expo: false },
  { sku: 'RAM-KGF-64G32D4-2', name: 'RAM Kingston Fury Beast 64GB (2x32GB) DDR4 3200MHz', brand: 'Kingston', series: 'Fury Beast', model: 'KF432C16BBK2/64', price: 3690000, memoryType: 'DDR4', capacityGb: 64, modules: 2, speedMhz: 3200, latency: 'CL16', voltage: '1.35V', rgb: false, xmp: true, expo: false },
  { sku: 'RAM-CRS-LPX-8G32D4', name: 'RAM Corsair Vengeance LPX 8GB (1x8GB) DDR4 3200MHz', brand: 'Corsair', series: 'Vengeance LPX', model: 'CMK8GX4M1E3200C16', price: 540000, memoryType: 'DDR4', capacityGb: 8, modules: 1, speedMhz: 3200, latency: 'CL16', voltage: '1.35V', rgb: false, xmp: true, expo: false },
  { sku: 'RAM-CRS-LPX-16G32D4', name: 'RAM Corsair Vengeance LPX 16GB (2x8GB) DDR4 3200MHz', brand: 'Corsair', series: 'Vengeance LPX', model: 'CMK16GX4M2E3200C16', price: 1050000, memoryType: 'DDR4', capacityGb: 16, modules: 2, speedMhz: 3200, latency: 'CL16', voltage: '1.35V', rgb: false, xmp: true, expo: false },
  { sku: 'RAM-CRS-LPX-32G32D4', name: 'RAM Corsair Vengeance LPX 32GB (2x16GB) DDR4 3200MHz', brand: 'Corsair', series: 'Vengeance LPX', model: 'CMK32GX4M2E3200C16', price: 1890000, memoryType: 'DDR4', capacityGb: 32, modules: 2, speedMhz: 3200, latency: 'CL16', voltage: '1.35V', rgb: false, xmp: true, expo: false },
  { sku: 'RAM-CRS-LPX-32G36D4', name: 'RAM Corsair Vengeance LPX 32GB (2x16GB) DDR4 3600MHz', brand: 'Corsair', series: 'Vengeance LPX', model: 'CMK32GX4M2D3600C18', price: 2090000, memoryType: 'DDR4', capacityGb: 32, modules: 2, speedMhz: 3600, latency: 'CL18', voltage: '1.35V', rgb: false, xmp: true, expo: false },
  { sku: 'RAM-CRS-LPX-64G32D4', name: 'RAM Corsair Vengeance LPX 64GB (2x32GB) DDR4 3200MHz', brand: 'Corsair', series: 'Vengeance LPX', model: 'CMK64GX4M2E3200C16', price: 3790000, memoryType: 'DDR4', capacityGb: 64, modules: 2, speedMhz: 3200, latency: 'CL16', voltage: '1.35V', rgb: false, xmp: true, expo: false },
  { sku: 'RAM-CRS-RGB-16G32D4', name: 'RAM Corsair Vengeance RGB RS 16GB (2x8GB) DDR4 3200MHz', brand: 'Corsair', series: 'Vengeance RGB RS', model: 'CMG16GX4M2E3200C16', price: 1290000, memoryType: 'DDR4', capacityGb: 16, modules: 2, speedMhz: 3200, latency: 'CL16', voltage: '1.35V', rgb: true, xmp: true, expo: false },
  { sku: 'RAM-CRS-RGB-32G36D4', name: 'RAM Corsair Vengeance RGB PRO 32GB (2x16GB) DDR4 3600MHz', brand: 'Corsair', series: 'Vengeance RGB PRO', model: 'CMW32GX4M2D3600C18', price: 2390000, memoryType: 'DDR4', capacityGb: 32, modules: 2, speedMhz: 3600, latency: 'CL18', voltage: '1.35V', rgb: true, xmp: true, expo: false },
  { sku: 'RAM-GSK-RIP-16G32D4', name: 'RAM G.Skill Ripjaws V 16GB (2x8GB) DDR4 3200MHz', brand: 'G.Skill', series: 'Ripjaws V', model: 'F4-3200C16D-16GVKB', price: 990000, memoryType: 'DDR4', capacityGb: 16, modules: 2, speedMhz: 3200, latency: 'CL16', voltage: '1.35V', rgb: false, xmp: true, expo: false },
  { sku: 'RAM-GSK-RIP-32G32D4', name: 'RAM G.Skill Ripjaws V 32GB (2x16GB) DDR4 3200MHz', brand: 'G.Skill', series: 'Ripjaws V', model: 'F4-3200C16D-32GVK', price: 1790000, memoryType: 'DDR4', capacityGb: 32, modules: 2, speedMhz: 3200, latency: 'CL16', voltage: '1.35V', rgb: false, xmp: true, expo: false },
  { sku: 'RAM-GSK-RIP-32G36D4', name: 'RAM G.Skill Ripjaws V 32GB (2x16GB) DDR4 3600MHz', brand: 'G.Skill', series: 'Ripjaws V', model: 'F4-3600C18D-32GVK', price: 1950000, memoryType: 'DDR4', capacityGb: 32, modules: 2, speedMhz: 3600, latency: 'CL18', voltage: '1.35V', rgb: false, xmp: true, expo: false },
  { sku: 'RAM-GSK-TRI-16G32D4', name: 'RAM G.Skill Trident Z RGB 16GB (2x8GB) DDR4 3200MHz', brand: 'G.Skill', series: 'Trident Z RGB', model: 'F4-3200C16D-16GTZR', price: 1390000, memoryType: 'DDR4', capacityGb: 16, modules: 2, speedMhz: 3200, latency: 'CL16', voltage: '1.35V', rgb: true, xmp: true, expo: false },
  { sku: 'RAM-GSK-TRI-32G36D4', name: 'RAM G.Skill Trident Z RGB 32GB (2x16GB) DDR4 3600MHz', brand: 'G.Skill', series: 'Trident Z RGB', model: 'F4-3600C18D-32GTZR', price: 2490000, memoryType: 'DDR4', capacityGb: 32, modules: 2, speedMhz: 3600, latency: 'CL18', voltage: '1.35V', rgb: true, xmp: true, expo: false },
  { sku: 'RAM-GSK-AEG-8G30D4', name: 'RAM G.Skill Aegis 8GB (1x8GB) DDR4 3000MHz', brand: 'G.Skill', series: 'Aegis', model: 'F4-3000C16S-8GISB', price: 460000, memoryType: 'DDR4', capacityGb: 8, modules: 1, speedMhz: 3000, latency: 'CL16', voltage: '1.35V', rgb: false, xmp: true, expo: false },
  { sku: 'RAM-ADT-D50-16G32D4', name: 'RAM ADATA XPG Spectrix D50 RGB 16GB (2x8GB) DDR4 3200MHz White', brand: 'ADATA', series: 'XPG Spectrix D50', model: 'AX4U32008G16A-DW50', price: 1250000, memoryType: 'DDR4', capacityGb: 16, modules: 2, speedMhz: 3200, latency: 'CL16', voltage: '1.35V', rgb: true, xmp: true, expo: false },
  { sku: 'RAM-ADT-D50-32G32D4', name: 'RAM ADATA XPG Spectrix D50 RGB 32GB (2x16GB) DDR4 3200MHz', brand: 'ADATA', series: 'XPG Spectrix D50', model: 'AX4U320016G16A-DT50', price: 2190000, memoryType: 'DDR4', capacityGb: 32, modules: 2, speedMhz: 3200, latency: 'CL16', voltage: '1.35V', rgb: true, xmp: true, expo: false },
  { sku: 'RAM-ADT-D35-16G32D4', name: 'RAM ADATA XPG Gammix D35 16GB (1x16GB) DDR4 3200MHz', brand: 'ADATA', series: 'XPG Gammix D35', model: 'AX4U320016G16A-SBKD35', price: 890000, memoryType: 'DDR4', capacityGb: 16, modules: 1, speedMhz: 3200, latency: 'CL16', voltage: '1.35V', rgb: false, xmp: true, expo: false },
  { sku: 'RAM-TMG-DLT-16G32D4', name: 'RAM TeamGroup T-Force Delta RGB 16GB (2x8GB) DDR4 3200MHz White', brand: 'TeamGroup', series: 'T-Force Delta RGB', model: 'TF4D416G3200HC16FDC01', price: 1290000, memoryType: 'DDR4', capacityGb: 16, modules: 2, speedMhz: 3200, latency: 'CL16', voltage: '1.35V', rgb: true, xmp: true, expo: false },
  { sku: 'RAM-TMG-VLC-32G32D4', name: 'RAM TeamGroup T-Force Vulcan Z 32GB (2x16GB) DDR4 3200MHz', brand: 'TeamGroup', series: 'T-Force Vulcan Z', model: 'TLZGD432G3200HC16FDC01', price: 1690000, memoryType: 'DDR4', capacityGb: 32, modules: 2, speedMhz: 3200, latency: 'CL16', voltage: '1.35V', rgb: false, xmp: true, expo: false },
  { sku: 'RAM-CRU-BAS-8G26D4', name: 'RAM Crucial Basics 8GB (1x8GB) DDR4 2666MHz', brand: 'Crucial', series: 'Basics', model: 'CB8GU2666', price: 450000, memoryType: 'DDR4', capacityGb: 8, modules: 1, speedMhz: 2666, latency: 'CL19', voltage: '1.2V', rgb: false, xmp: false, expo: false },
  { sku: 'RAM-CRU-PRO-32G32D4', name: 'RAM Crucial Pro 32GB (2x16GB) DDR4 3200MHz', brand: 'Crucial', series: 'Pro', model: 'CP2K16G4DFRA32A', price: 1750000, memoryType: 'DDR4', capacityGb: 32, modules: 2, speedMhz: 3200, latency: 'CL22', voltage: '1.2V', rgb: false, xmp: true, expo: false },
  { sku: 'RAM-PAT-VPR-16G36D4', name: 'RAM Patriot Viper Steel 16GB (2x8GB) DDR4 3600MHz', brand: 'Patriot', series: 'Viper Steel', model: 'PVS416G360C8K', price: 1150000, memoryType: 'DDR4', capacityGb: 16, modules: 2, speedMhz: 3600, latency: 'CL18', voltage: '1.35V', rgb: false, xmp: true, expo: false },
  { sku: 'RAM-PAT-VPR-32G36D4', name: 'RAM Patriot Viper Steel 32GB (2x16GB) DDR4 3600MHz', brand: 'Patriot', series: 'Viper Steel', model: 'PVS432G360C8K', price: 1990000, memoryType: 'DDR4', capacityGb: 32, modules: 2, speedMhz: 3600, latency: 'CL18', voltage: '1.35V', rgb: false, xmp: true, expo: false },
  { sku: 'RAM-PAT-SGN-16G32D4', name: 'RAM Patriot Signature Line 16GB (1x16GB) DDR4 3200MHz', brand: 'Patriot', series: 'Signature', model: 'PSD416G32002', price: 850000, memoryType: 'DDR4', capacityGb: 16, modules: 1, speedMhz: 3200, latency: 'CL22', voltage: '1.2V', rgb: false, xmp: false, expo: false },

  // === DDR5 (40 models) ===
  { sku: 'RAM-KGF-8G52D5', name: 'RAM Kingston Fury Beast 8GB (1x8GB) DDR5 5200MHz', brand: 'Kingston', series: 'Fury Beast', model: 'KF552C40BB-8', price: 890000, memoryType: 'DDR5', capacityGb: 8, modules: 1, speedMhz: 5200, latency: 'CL40', voltage: '1.25V', rgb: false, xmp: true, expo: false },
  { sku: 'RAM-KGF-16G52D5', name: 'RAM Kingston Fury Beast 16GB (1x16GB) DDR5 5200MHz', brand: 'Kingston', series: 'Fury Beast', model: 'KF552C40BB-16', price: 1350000, memoryType: 'DDR5', capacityGb: 16, modules: 1, speedMhz: 5200, latency: 'CL40', voltage: '1.25V', rgb: false, xmp: true, expo: false },
  { sku: 'RAM-KGF-16G56D5', name: 'RAM Kingston Fury Beast 16GB (1x16GB) DDR5 5600MHz', brand: 'Kingston', series: 'Fury Beast', model: 'KF556C40BB-16', price: 1450000, memoryType: 'DDR5', capacityGb: 16, modules: 1, speedMhz: 5600, latency: 'CL40', voltage: '1.25V', rgb: false, xmp: true, expo: false },
  { sku: 'RAM-KGF-32G56D5-RGB', name: 'RAM Kingston Fury Beast RGB 32GB (2x16GB) DDR5 5600MHz', brand: 'Kingston', series: 'Fury Beast RGB', model: 'KF556C36BBEAK2-32', price: 2890000, memoryType: 'DDR5', capacityGb: 32, modules: 2, speedMhz: 5600, latency: 'CL36', voltage: '1.25V', rgb: true, xmp: true, expo: true },
  { sku: 'RAM-KGF-32G60D5', name: 'RAM Kingston Fury Beast 32GB (2x16GB) DDR5 6000MHz', brand: 'Kingston', series: 'Fury Beast', model: 'KF560C30BBEK2-32', price: 2990000, memoryType: 'DDR5', capacityGb: 32, modules: 2, speedMhz: 6000, latency: 'CL30', voltage: '1.4V', rgb: false, xmp: true, expo: true },
  { sku: 'RAM-KGF-32G60D5-RGB', name: 'RAM Kingston Fury Beast RGB 32GB (2x16GB) DDR5 6000MHz', brand: 'Kingston', series: 'Fury Beast RGB', model: 'KF560C30BBEAK2-32', price: 3290000, memoryType: 'DDR5', capacityGb: 32, modules: 2, speedMhz: 6000, latency: 'CL30', voltage: '1.4V', rgb: true, xmp: true, expo: true },
  { sku: 'RAM-KGF-64G60D5-RGB', name: 'RAM Kingston Fury Beast RGB 64GB (2x32GB) DDR5 6000MHz', brand: 'Kingston', series: 'Fury Beast RGB', model: 'KF560C36BBEAK2-64', price: 5890000, memoryType: 'DDR5', capacityGb: 64, modules: 2, speedMhz: 6000, latency: 'CL36', voltage: '1.35V', rgb: true, xmp: true, expo: true },
  { sku: 'RAM-KGF-RNG-32G64D5', name: 'RAM Kingston Fury Renegade RGB 32GB (2x16GB) DDR5 6400MHz', brand: 'Kingston', series: 'Fury Renegade', model: 'KF564C32RSAK2-32', price: 3790000, memoryType: 'DDR5', capacityGb: 32, modules: 2, speedMhz: 6400, latency: 'CL32', voltage: '1.4V', rgb: true, xmp: true, expo: false },
  { sku: 'RAM-CRS-VNG-32G56D5', name: 'RAM Corsair Vengeance 32GB (2x16GB) DDR5 5600MHz Black', brand: 'Corsair', series: 'Vengeance', model: 'CMK32GX5M2B5600C36', price: 2690000, memoryType: 'DDR5', capacityGb: 32, modules: 2, speedMhz: 5600, latency: 'CL36', voltage: '1.25V', rgb: false, xmp: true, expo: false },
  { sku: 'RAM-CRS-VNG-32G60D5', name: 'RAM Corsair Vengeance 32GB (2x16GB) DDR5 6000MHz Grey (EXPO)', brand: 'Corsair', series: 'Vengeance', model: 'CMK32GX5M2B6000Z30', price: 3090000, memoryType: 'DDR5', capacityGb: 32, modules: 2, speedMhz: 6000, latency: 'CL30', voltage: '1.4V', rgb: false, xmp: true, expo: true },
  { sku: 'RAM-CRS-VRGB-32G60D5-B', name: 'RAM Corsair Vengeance RGB 32GB (2x16GB) DDR5 6000MHz Black', brand: 'Corsair', series: 'Vengeance RGB', model: 'CMH32GX5M2E6000C36', price: 3190000, memoryType: 'DDR5', capacityGb: 32, modules: 2, speedMhz: 6000, latency: 'CL36', voltage: '1.35V', rgb: true, xmp: true, expo: false },
  { sku: 'RAM-CRS-VRGB-32G60D5-W', name: 'RAM Corsair Vengeance RGB 32GB (2x16GB) DDR5 6000MHz White', brand: 'Corsair', series: 'Vengeance RGB', model: 'CMH32GX5M2E6000C36W', price: 3290000, memoryType: 'DDR5', capacityGb: 32, modules: 2, speedMhz: 6000, latency: 'CL36', voltage: '1.35V', rgb: true, xmp: true, expo: false },
  { sku: 'RAM-CRS-VRGB-48G60D5', name: 'RAM Corsair Vengeance RGB 48GB (2x24GB) DDR5 6000MHz', brand: 'Corsair', series: 'Vengeance RGB', model: 'CMH48GX5M2B6000C30', price: 4890000, memoryType: 'DDR5', capacityGb: 48, modules: 2, speedMhz: 6000, latency: 'CL30', voltage: '1.4V', rgb: true, xmp: true, expo: false },
  { sku: 'RAM-CRS-VNG-64G56D5', name: 'RAM Corsair Vengeance 64GB (2x32GB) DDR5 5600MHz', brand: 'Corsair', series: 'Vengeance', model: 'CMK64GX5M2B5600C40', price: 5490000, memoryType: 'DDR5', capacityGb: 64, modules: 2, speedMhz: 5600, latency: 'CL40', voltage: '1.25V', rgb: false, xmp: true, expo: false },
  { sku: 'RAM-CRS-VRGB-96G56D5', name: 'RAM Corsair Vengeance RGB 96GB (2x48GB) DDR5 5600MHz', brand: 'Corsair', series: 'Vengeance RGB', model: 'CMH96GX5M2B5600C40', price: 8890000, memoryType: 'DDR5', capacityGb: 96, modules: 2, speedMhz: 5600, latency: 'CL40', voltage: '1.25V', rgb: true, xmp: true, expo: false },
  { sku: 'RAM-CRS-DOM-32G60D5', name: 'RAM Corsair Dominator Titanium RGB 32GB (2x16GB) DDR5 6000MHz White', brand: 'Corsair', series: 'Dominator Titanium', model: 'CMP32GX5M2B6000C30W', price: 4790000, memoryType: 'DDR5', capacityGb: 32, modules: 2, speedMhz: 6000, latency: 'CL30', voltage: '1.4V', rgb: true, xmp: true, expo: false },
  { sku: 'RAM-CRS-DOM-64G64D5', name: 'RAM Corsair Dominator Titanium RGB 64GB (2x32GB) DDR5 6400MHz', brand: 'Corsair', series: 'Dominator Titanium', model: 'CMP64GX5M2B6400C32', price: 7990000, memoryType: 'DDR5', capacityGb: 64, modules: 2, speedMhz: 6400, latency: 'CL32', voltage: '1.4V', rgb: true, xmp: true, expo: false },
  { sku: 'RAM-CRS-DOM-32G72D5', name: 'RAM Corsair Dominator Titanium RGB 32GB (2x16GB) DDR5 7200MHz', brand: 'Corsair', series: 'Dominator Titanium', model: 'CMP32GX5M2X7200C34', price: 5690000, memoryType: 'DDR5', capacityGb: 32, modules: 2, speedMhz: 7200, latency: 'CL34', voltage: '1.45V', rgb: true, xmp: true, expo: false },
  { sku: 'RAM-GSK-S5-32G56D5', name: 'RAM G.Skill Ripjaws S5 32GB (2x16GB) DDR5 5600MHz', brand: 'G.Skill', series: 'Ripjaws S5', model: 'F5-5600J3636C16GX2-RS5K', price: 2790000, memoryType: 'DDR5', capacityGb: 32, modules: 2, speedMhz: 5600, latency: 'CL36', voltage: '1.25V', rgb: false, xmp: true, expo: false },
  { sku: 'RAM-GSK-X5-32G60D5', name: 'RAM G.Skill Flare X5 32GB (2x16GB) DDR5 6000MHz (AMD EXPO)', brand: 'G.Skill', series: 'Flare X5', model: 'F5-6000J3038F16GX2-FX5', price: 2990000, memoryType: 'DDR5', capacityGb: 32, modules: 2, speedMhz: 6000, latency: 'CL30', voltage: '1.35V', rgb: false, xmp: false, expo: true },
  { sku: 'RAM-GSK-Z5-32G60D5', name: 'RAM G.Skill Trident Z5 RGB 32GB (2x16GB) DDR5 6000MHz', brand: 'G.Skill', series: 'Trident Z5 RGB', model: 'F5-6000J3040F16GX2-TZ5RK', price: 3490000, memoryType: 'DDR5', capacityGb: 32, modules: 2, speedMhz: 6000, latency: 'CL30', voltage: '1.35V', rgb: true, xmp: true, expo: false },
  { sku: 'RAM-GSK-Z5N-32G60D5', name: 'RAM G.Skill Trident Z5 Neo RGB 32GB (2x16GB) DDR5 6000MHz (EXPO)', brand: 'G.Skill', series: 'Trident Z5 Neo RGB', model: 'F5-6000J3038F16GX2-TZ5NR', price: 3590000, memoryType: 'DDR5', capacityGb: 32, modules: 2, speedMhz: 6000, latency: 'CL30', voltage: '1.35V', rgb: true, xmp: false, expo: true },
  { sku: 'RAM-GSK-Z5-32G64D5', name: 'RAM G.Skill Trident Z5 RGB 32GB (2x16GB) DDR5 6400MHz', brand: 'G.Skill', series: 'Trident Z5 RGB', model: 'F5-6400J3239G16GX2-TZ5RK', price: 3790000, memoryType: 'DDR5', capacityGb: 32, modules: 2, speedMhz: 6400, latency: 'CL32', voltage: '1.4V', rgb: true, xmp: true, expo: false },
  { sku: 'RAM-GSK-Z5-48G68D5', name: 'RAM G.Skill Trident Z5 RGB 48GB (2x24GB) DDR5 6800MHz', brand: 'G.Skill', series: 'Trident Z5 RGB', model: 'F5-6800J3446F24GX2-TZ5RK', price: 5490000, memoryType: 'DDR5', capacityGb: 48, modules: 2, speedMhz: 6800, latency: 'CL34', voltage: '1.35V', rgb: true, xmp: true, expo: false },
  { sku: 'RAM-GSK-Z5N-64G60D5', name: 'RAM G.Skill Trident Z5 Neo RGB 64GB (2x32GB) DDR5 6000MHz', brand: 'G.Skill', series: 'Trident Z5 Neo RGB', model: 'F5-6000J3040G32GX2-TZ5NR', price: 6490000, memoryType: 'DDR5', capacityGb: 64, modules: 2, speedMhz: 6000, latency: 'CL30', voltage: '1.4V', rgb: true, xmp: false, expo: true },
  { sku: 'RAM-GSK-Z5-96G64D5', name: 'RAM G.Skill Trident Z5 RGB 96GB (2x48GB) DDR5 6400MHz', brand: 'G.Skill', series: 'Trident Z5 RGB', model: 'F5-6400J3239F48GX2-TZ5RK', price: 9690000, memoryType: 'DDR5', capacityGb: 96, modules: 2, speedMhz: 6400, latency: 'CL32', voltage: '1.35V', rgb: true, xmp: true, expo: false },
  { sku: 'RAM-ADT-LNC-32G60D5-B', name: 'RAM ADATA XPG Lancer RGB 32GB (2x16GB) DDR5 6000MHz Black', brand: 'ADATA', series: 'XPG Lancer RGB', model: 'AX5U6000C3016G-DCLARBK', price: 3150000, memoryType: 'DDR5', capacityGb: 32, modules: 2, speedMhz: 6000, latency: 'CL30', voltage: '1.35V', rgb: true, xmp: true, expo: true },
  { sku: 'RAM-ADT-LNC-32G60D5-W', name: 'RAM ADATA XPG Lancer RGB 32GB (2x16GB) DDR5 6000MHz White', brand: 'ADATA', series: 'XPG Lancer RGB', model: 'AX5U6000C3016G-DCLARWH', price: 3250000, memoryType: 'DDR5', capacityGb: 32, modules: 2, speedMhz: 6000, latency: 'CL30', voltage: '1.35V', rgb: true, xmp: true, expo: true },
  { sku: 'RAM-ADT-LNC-16G56D5', name: 'RAM ADATA XPG Lancer Blade 16GB (1x16GB) DDR5 5600MHz', brand: 'ADATA', series: 'XPG Lancer Blade', model: 'AX5U5600C4616G-SLABBK', price: 1390000, memoryType: 'DDR5', capacityGb: 16, modules: 1, speedMhz: 5600, latency: 'CL46', voltage: '1.1V', rgb: false, xmp: true, expo: true },
  { sku: 'RAM-ADT-LNC-64G60D5', name: 'RAM ADATA XPG Lancer RGB 64GB (2x32GB) DDR5 6000MHz', brand: 'ADATA', series: 'XPG Lancer RGB', model: 'AX5U6000C3032G-DCLARBK', price: 5990000, memoryType: 'DDR5', capacityGb: 64, modules: 2, speedMhz: 6000, latency: 'CL30', voltage: '1.35V', rgb: true, xmp: true, expo: true },
  { sku: 'RAM-TMG-DLT-32G60D5-B', name: 'RAM TeamGroup T-Force Delta RGB 32GB (2x16GB) DDR5 6000MHz Black', brand: 'TeamGroup', series: 'T-Force Delta RGB', model: 'FF3D532G6000HC30DC01', price: 3190000, memoryType: 'DDR5', capacityGb: 32, modules: 2, speedMhz: 6000, latency: 'CL30', voltage: '1.35V', rgb: true, xmp: true, expo: true },
  { sku: 'RAM-TMG-DLT-32G60D5-W', name: 'RAM TeamGroup T-Force Delta RGB 32GB (2x16GB) DDR5 6000MHz White', brand: 'TeamGroup', series: 'T-Force Delta RGB', model: 'FF4D532G6000HC30DC01', price: 3290000, memoryType: 'DDR5', capacityGb: 32, modules: 2, speedMhz: 6000, latency: 'CL30', voltage: '1.35V', rgb: true, xmp: true, expo: true },
  { sku: 'RAM-TMG-VLC-32G56D5', name: 'RAM TeamGroup T-Force Vulcan 32GB (2x16GB) DDR5 5600MHz', brand: 'TeamGroup', series: 'T-Force Vulcan', model: 'FLBD532G5600HC36BDC01', price: 2590000, memoryType: 'DDR5', capacityGb: 32, modules: 2, speedMhz: 5600, latency: 'CL36', voltage: '1.2V', rgb: false, xmp: true, expo: false },
  { sku: 'RAM-TMG-CRT-64G60D5', name: 'RAM TeamGroup T-Create Expert 64GB (2x32GB) DDR5 6000MHz', brand: 'TeamGroup', series: 'T-Create Expert', model: 'CTCED564G6000HC34BDC01', price: 5690000, memoryType: 'DDR5', capacityGb: 64, modules: 2, speedMhz: 6000, latency: 'CL34', voltage: '1.35V', rgb: false, xmp: true, expo: true },
  { sku: 'RAM-CRU-16G48D5', name: 'RAM Crucial 16GB (1x16GB) DDR5 4800MHz', brand: 'Crucial', series: 'Standard', model: 'CT16G48C40U5', price: 1290000, memoryType: 'DDR5', capacityGb: 16, modules: 1, speedMhz: 4800, latency: 'CL40', voltage: '1.1V', rgb: false, xmp: false, expo: false },
  { sku: 'RAM-CRU-PRO-32G56D5', name: 'RAM Crucial Pro 32GB (2x16GB) DDR5 5600MHz', brand: 'Crucial', series: 'Pro', model: 'CP2K16G56C46U5', price: 2590000, memoryType: 'DDR5', capacityGb: 32, modules: 2, speedMhz: 5600, latency: 'CL46', voltage: '1.1V', rgb: false, xmp: true, expo: true },
  { sku: 'RAM-CRU-PRO-48G60D5', name: 'RAM Crucial Pro 48GB (2x24GB) DDR5 6000MHz Overclocking', brand: 'Crucial', series: 'Pro OC', model: 'CP2K24G60C48U5', price: 4290000, memoryType: 'DDR5', capacityGb: 48, modules: 2, speedMhz: 6000, latency: 'CL48', voltage: '1.1V', rgb: false, xmp: true, expo: true },
  { sku: 'RAM-PAT-VNM-32G60D5', name: 'RAM Patriot Viper Venom 32GB (2x16GB) DDR5 6000MHz', brand: 'Patriot', series: 'Viper Venom', model: 'PVV532G600C30K', price: 2790000, memoryType: 'DDR5', capacityGb: 32, modules: 2, speedMhz: 6000, latency: 'CL30', voltage: '1.35V', rgb: false, xmp: true, expo: true },
  { sku: 'RAM-PAT-VNM-32G64D5-RGB', name: 'RAM Patriot Viper Venom RGB 32GB (2x16GB) DDR5 6400MHz', brand: 'Patriot', series: 'Viper Venom RGB', model: 'PVVR532G640C32K', price: 3190000, memoryType: 'DDR5', capacityGb: 32, modules: 2, speedMhz: 6400, latency: 'CL32', voltage: '1.4V', rgb: true, xmp: true, expo: false },
  { sku: 'RAM-PAT-VNM-64G60D5', name: 'RAM Patriot Viper Venom 64GB (2x32GB) DDR5 6000MHz', brand: 'Patriot', series: 'Viper Venom', model: 'PVV564G600C36K', price: 5290000, memoryType: 'DDR5', capacityGb: 64, modules: 2, speedMhz: 6000, latency: 'CL36', voltage: '1.35V', rgb: false, xmp: true, expo: true }
];

export const ramsSeed = RAW_RAMS.map((r) =>
  buildCatalogItem({
    sku: r.sku,
    name: r.name,
    brand: r.brand,
    category: 'RAM',
    model: r.model,
    series: r.series,
    price: r.price,
    warrantyMonths: 36,
    description: `${r.name} (${r.modules === 1 ? 'Thanh đơn' : `Kit ${r.modules} thanh`}, ${r.latency}, ${r.voltage}${r.rgb ? ', LED RGB' : ''}).`,
    tags: ['ram', r.memoryType.toLowerCase(), `${r.capacityGb}gb`, r.rgb ? 'rgb' : 'non-rgb'],
    specifications: {
      memoryType: r.memoryType,
      capacityGb: r.capacityGb,
      modules: r.modules,
      kitCapacity: `${r.capacityGb}GB (${r.modules}x${r.capacityGb / r.modules}GB)`,
      speedMhz: r.speedMhz,
      latency: r.latency,
      voltage: r.voltage,
      ecc: false,
      bufferedType: 'Unbuffered',
      xmp: r.xmp,
      expo: r.expo,
      rgb: r.rgb,
      heatsink: r.series !== 'Basics' && r.series !== 'Signature' && r.series !== 'Standard',
      formFactor: 'DIMM'
    }
  })
);
