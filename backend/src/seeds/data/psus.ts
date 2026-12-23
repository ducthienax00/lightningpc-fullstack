import { buildCatalogItem } from './helpers';

interface PsuDef {
  sku: string;
  name: string;
  brand: string;
  series: string;
  model: string;
  price: number;
  wattage: number;
  efficiencyRating: string;
  atxVersion: string;
  pcie5Ready: boolean;
  modularType: 'Full Modular' | 'Semi Modular' | 'Non-Modular';
  fanSizeMm: number;
  warrantyMonths: number;
}

const RAW_PSUS: PsuDef[] = [
  // === 450W - 550W (15 models) ===
  { sku: 'PSU-CRS-CV450', name: 'Nguồn Corsair CV450 450W 80 Plus Bronze', brand: 'Corsair', series: 'CV', model: 'CP-9020209-NA', price: 950000, wattage: 450, efficiencyRating: '80 Plus Bronze', atxVersion: 'ATX 2.4', pcie5Ready: false, modularType: 'Non-Modular', fanSizeMm: 120, warrantyMonths: 36 },
  { sku: 'PSU-CLM-MWE450', name: 'Nguồn Cooler Master MWE 450 Bronze V2 450W', brand: 'Cooler Master', series: 'MWE Bronze', model: 'MPE-4501-ACAAB', price: 990000, wattage: 450, efficiencyRating: '80 Plus Bronze', atxVersion: 'ATX 2.52', pcie5Ready: false, modularType: 'Non-Modular', fanSizeMm: 120, warrantyMonths: 60 },
  { sku: 'PSU-DPC-PF450', name: 'Nguồn DeepCool PF450 450W 80 Plus Standard', brand: 'DeepCool', series: 'PF', model: 'R-PF450D-HA0B', price: 790000, wattage: 450, efficiencyRating: '80 Plus Standard', atxVersion: 'ATX 2.4', pcie5Ready: false, modularType: 'Non-Modular', fanSizeMm: 120, warrantyMonths: 36 },
  { sku: 'PSU-FSP-HV550', name: 'Nguồn FSP HV PRO 550W 80 Plus Bronze', brand: 'FSP', series: 'HV PRO', model: 'FSP550-51AAC', price: 1090000, wattage: 550, efficiencyRating: '80 Plus Bronze', atxVersion: 'ATX 2.52', pcie5Ready: false, modularType: 'Non-Modular', fanSizeMm: 120, warrantyMonths: 36 },
  { sku: 'PSU-CRS-CV550', name: 'Nguồn Corsair CV550 550W 80 Plus Bronze', brand: 'Corsair', series: 'CV', model: 'CP-9020210-NA', price: 1190000, wattage: 550, efficiencyRating: '80 Plus Bronze', atxVersion: 'ATX 2.4', pcie5Ready: false, modularType: 'Non-Modular', fanSizeMm: 120, warrantyMonths: 36 },
  { sku: 'PSU-CRS-CX550', name: 'Nguồn Corsair CX550 550W 80 Plus Bronze', brand: 'Corsair', series: 'CX', model: 'CP-9020277-NA', price: 1290000, wattage: 550, efficiencyRating: '80 Plus Bronze', atxVersion: 'ATX 2.4', pcie5Ready: false, modularType: 'Non-Modular', fanSizeMm: 120, warrantyMonths: 60 },
  { sku: 'PSU-MSI-A550BN', name: 'Nguồn MSI MAG A550BN 550W 80 Plus Bronze', brand: 'MSI', series: 'MAG', model: 'MAG A550BN', price: 1190000, wattage: 550, efficiencyRating: '80 Plus Bronze', atxVersion: 'ATX 2.4', pcie5Ready: false, modularType: 'Non-Modular', fanSizeMm: 120, warrantyMonths: 60 },
  { sku: 'PSU-CLM-MWE550', name: 'Nguồn Cooler Master MWE 550 Bronze V2 550W', brand: 'Cooler Master', series: 'MWE Bronze', model: 'MPE-5501-ACAAB', price: 1250000, wattage: 550, efficiencyRating: '80 Plus Bronze', atxVersion: 'ATX 2.52', pcie5Ready: false, modularType: 'Non-Modular', fanSizeMm: 120, warrantyMonths: 60 },
  { sku: 'PSU-DPC-PK550D', name: 'Nguồn DeepCool PK550D 550W 80 Plus Bronze', brand: 'DeepCool', series: 'PK-D', model: 'R-PK550D-FA0B', price: 1150000, wattage: 550, efficiencyRating: '80 Plus Bronze', atxVersion: 'ATX 2.4', pcie5Ready: false, modularType: 'Non-Modular', fanSizeMm: 120, warrantyMonths: 60 },
  { sku: 'PSU-GIG-P550B', name: 'Nguồn Gigabyte P550B 550W 80 Plus Bronze', brand: 'Gigabyte', series: 'P-Series', model: 'GP-P550B', price: 1150000, wattage: 550, efficiencyRating: '80 Plus Bronze', atxVersion: 'ATX 2.31', pcie5Ready: false, modularType: 'Non-Modular', fanSizeMm: 120, warrantyMonths: 36 },
  { sku: 'PSU-ASU-TUF550B', name: 'Nguồn ASUS TUF Gaming 550W Bronze', brand: 'ASUS', series: 'TUF Gaming', model: 'TUF-GAMING-550B', price: 1490000, wattage: 550, efficiencyRating: '80 Plus Bronze', atxVersion: 'ATX 2.4', pcie5Ready: false, modularType: 'Non-Modular', fanSizeMm: 135, warrantyMonths: 72 },
  { sku: 'PSU-ANT-CSK550', name: 'Nguồn Antec CSK550 550W 80 Plus Bronze', brand: 'Antec', series: 'CSK', model: 'CSK550', price: 1090000, wattage: 550, efficiencyRating: '80 Plus Bronze', atxVersion: 'ATX 2.4', pcie5Ready: false, modularType: 'Non-Modular', fanSizeMm: 120, warrantyMonths: 36 },
  { sku: 'PSU-TMT-SM500', name: 'Nguồn Thermaltake Smart BX1 550W 80 Plus Bronze', brand: 'Thermaltake', series: 'Smart BX1', model: 'PS-SPD-0550NNSAB', price: 1190000, wattage: 550, efficiencyRating: '80 Plus Bronze', atxVersion: 'ATX 2.3', pcie5Ready: false, modularType: 'Non-Modular', fanSizeMm: 120, warrantyMonths: 60 },
  { sku: 'PSU-SSN-B12-550', name: 'Nguồn Seasonic B12 BC-550 550W 80 Plus Bronze', brand: 'Seasonic', series: 'B12 BC', model: 'B12-BC-550', price: 1390000, wattage: 550, efficiencyRating: '80 Plus Bronze', atxVersion: 'ATX 2.4', pcie5Ready: false, modularType: 'Non-Modular', fanSizeMm: 120, warrantyMonths: 60 },
  { sku: 'PSU-SPF-ZILLION550', name: 'Nguồn Super Flower Zillion DB 550W 80 Plus Bronze', brand: 'Super Flower', series: 'Zillion', model: 'SF-550Z12DB', price: 1190000, wattage: 550, efficiencyRating: '80 Plus Bronze', atxVersion: 'ATX 2.4', pcie5Ready: false, modularType: 'Non-Modular', fanSizeMm: 120, warrantyMonths: 36 },

  // === 650W - 750W (24 models) ===
  { sku: 'PSU-CRS-CX650', name: 'Nguồn Corsair CX650 650W 80 Plus Bronze', brand: 'Corsair', series: 'CX', model: 'CP-9020278-NA', price: 1450000, wattage: 650, efficiencyRating: '80 Plus Bronze', atxVersion: 'ATX 2.4', pcie5Ready: false, modularType: 'Non-Modular', fanSizeMm: 120, warrantyMonths: 60 },
  { sku: 'PSU-MSI-A650BN', name: 'Nguồn MSI MAG A650BN 650W 80 Plus Bronze', brand: 'MSI', series: 'MAG', model: 'MAG A650BN', price: 1350000, wattage: 650, efficiencyRating: '80 Plus Bronze', atxVersion: 'ATX 2.4', pcie5Ready: false, modularType: 'Non-Modular', fanSizeMm: 120, warrantyMonths: 60 },
  { sku: 'PSU-DPC-PK650D', name: 'Nguồn DeepCool PK650D 650W 80 Plus Bronze', brand: 'DeepCool', series: 'PK-D', model: 'R-PK650D-FA0B', price: 1290000, wattage: 650, efficiencyRating: '80 Plus Bronze', atxVersion: 'ATX 2.4', pcie5Ready: false, modularType: 'Non-Modular', fanSizeMm: 120, warrantyMonths: 60 },
  { sku: 'PSU-CLM-MWE650', name: 'Nguồn Cooler Master MWE 650 Bronze V2 650W', brand: 'Cooler Master', series: 'MWE Bronze', model: 'MPE-6501-ACAAB', price: 1490000, wattage: 650, efficiencyRating: '80 Plus Bronze', atxVersion: 'ATX 2.52', pcie5Ready: false, modularType: 'Non-Modular', fanSizeMm: 120, warrantyMonths: 60 },
  { sku: 'PSU-ASU-TUF650B', name: 'Nguồn ASUS TUF Gaming 650W Bronze', brand: 'ASUS', series: 'TUF Gaming', model: 'TUF-GAMING-650B', price: 1790000, wattage: 650, efficiencyRating: '80 Plus Bronze', atxVersion: 'ATX 2.4', pcie5Ready: false, modularType: 'Non-Modular', fanSizeMm: 135, warrantyMonths: 72 },
  { sku: 'PSU-SSN-B12-650', name: 'Nguồn Seasonic B12 BC-650 650W 80 Plus Bronze', brand: 'Seasonic', series: 'B12 BC', model: 'B12-BC-650', price: 1690000, wattage: 650, efficiencyRating: '80 Plus Bronze', atxVersion: 'ATX 2.4', pcie5Ready: false, modularType: 'Non-Modular', fanSizeMm: 120, warrantyMonths: 60 },
  { sku: 'PSU-FSP-HV650', name: 'Nguồn FSP HV PRO 650W 80 Plus Bronze', brand: 'FSP', series: 'HV PRO', model: 'FSP650-51AAC', price: 1290000, wattage: 650, efficiencyRating: '80 Plus Bronze', atxVersion: 'ATX 2.52', pcie5Ready: false, modularType: 'Non-Modular', fanSizeMm: 120, warrantyMonths: 36 },
  { sku: 'PSU-GIG-P650B', name: 'Nguồn Gigabyte P650B 650W 80 Plus Bronze', brand: 'Gigabyte', series: 'P-Series', model: 'GP-P650B', price: 1350000, wattage: 650, efficiencyRating: '80 Plus Bronze', atxVersion: 'ATX 2.31', pcie5Ready: false, modularType: 'Non-Modular', fanSizeMm: 120, warrantyMonths: 36 },
  { sku: 'PSU-ANT-NE650GM', name: 'Nguồn Antec NeoECO NE650G M 650W 80 Plus Gold Full Modular', brand: 'Antec', series: 'NeoECO', model: 'NE650G M', price: 2190000, wattage: 650, efficiencyRating: '80 Plus Gold', atxVersion: 'ATX 2.4', pcie5Ready: false, modularType: 'Full Modular', fanSizeMm: 120, warrantyMonths: 84 },
  { sku: 'PSU-CRS-CX750', name: 'Nguồn Corsair CX750 750W 80 Plus Bronze', brand: 'Corsair', series: 'CX', model: 'CP-9020279-NA', price: 1690000, wattage: 750, efficiencyRating: '80 Plus Bronze', atxVersion: 'ATX 2.4', pcie5Ready: false, modularType: 'Non-Modular', fanSizeMm: 120, warrantyMonths: 60 },
  { sku: 'PSU-CRS-RM750E', name: 'Nguồn Corsair RM750e 750W 80 Plus Gold ATX 3.0 Full Modular', brand: 'Corsair', series: 'RMe', model: 'CP-9020262-NA', price: 2790000, wattage: 750, efficiencyRating: '80 Plus Gold', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 120, warrantyMonths: 84 },
  { sku: 'PSU-CRS-RM750X', name: 'Nguồn Corsair RM750x 750W 80 Plus Gold Full Modular', brand: 'Corsair', series: 'RMx', model: 'CP-9020199-NA', price: 3190000, wattage: 750, efficiencyRating: '80 Plus Gold', atxVersion: 'ATX 2.4', pcie5Ready: false, modularType: 'Full Modular', fanSizeMm: 135, warrantyMonths: 120 },
  { sku: 'PSU-MSI-A750BN', name: 'Nguồn MSI MAG A750BN PCIE5 750W 80 Plus Bronze', brand: 'MSI', series: 'MAG', model: 'MAG A750BN PCIE5', price: 1790000, wattage: 750, efficiencyRating: '80 Plus Bronze', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Non-Modular', fanSizeMm: 120, warrantyMonths: 60 },
  { sku: 'PSU-MSI-A750GL', name: 'Nguồn MSI MAG A750GL PCIE5 750W 80 Plus Gold Full Modular', brand: 'MSI', series: 'MAG', model: 'MAG A750GL PCIE5', price: 2690000, wattage: 750, efficiencyRating: '80 Plus Gold', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 120, warrantyMonths: 84 },
  { sku: 'PSU-ASU-TUF750G', name: 'Nguồn ASUS TUF Gaming 750W 80 Plus Gold ATX 3.0 Full Modular', brand: 'ASUS', series: 'TUF Gaming', model: 'TUF-GAMING-750G', price: 2890000, wattage: 750, efficiencyRating: '80 Plus Gold', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 135, warrantyMonths: 120 },
  { sku: 'PSU-ASU-PRIME750G', name: 'Nguồn ASUS Prime 750W Gold ATX 3.0 Full Modular', brand: 'ASUS', series: 'Prime', model: 'AP-750G', price: 2590000, wattage: 750, efficiencyRating: '80 Plus Gold', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 135, warrantyMonths: 96 },
  { sku: 'PSU-SSN-GX750', name: 'Nguồn Seasonic Focus GX-750 ATX 3.0 750W Gold Full Modular', brand: 'Seasonic', series: 'Focus GX', model: 'FOCUS-GX-750-ATX30', price: 3290000, wattage: 750, efficiencyRating: '80 Plus Gold', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 135, warrantyMonths: 120 },
  { sku: 'PSU-CLM-MWE750', name: 'Nguồn Cooler Master MWE 750 Bronze V2 750W', brand: 'Cooler Master', series: 'MWE Bronze', model: 'MPE-7501-ACAAB', price: 1790000, wattage: 750, efficiencyRating: '80 Plus Bronze', atxVersion: 'ATX 2.52', pcie5Ready: false, modularType: 'Non-Modular', fanSizeMm: 120, warrantyMonths: 60 },
  { sku: 'PSU-CLM-GX2-750', name: 'Nguồn Cooler Master GX II Gold 750W ATX 3.0 Full Modular', brand: 'Cooler Master', series: 'GX II Gold', model: 'MPX-7503-AFAG', price: 2690000, wattage: 750, efficiencyRating: '80 Plus Gold', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 120, warrantyMonths: 120 },
  { sku: 'PSU-DPC-DQ750M', name: 'Nguồn DeepCool DQ750-M-V2L 750W 80 Plus Gold Full Modular', brand: 'DeepCool', series: 'DQ-M', model: 'DP-GD-DQ750-M-V2L', price: 2390000, wattage: 750, efficiencyRating: '80 Plus Gold', atxVersion: 'ATX 2.4', pcie5Ready: false, modularType: 'Full Modular', fanSizeMm: 120, warrantyMonths: 120 },
  { sku: 'PSU-GIG-UD750GM', name: 'Nguồn Gigabyte UD750GM PG5 750W 80 Plus Gold ATX 3.0', brand: 'Gigabyte', series: 'Ultra Durable', model: 'GP-UD750GM PG5', price: 2490000, wattage: 750, efficiencyRating: '80 Plus Gold', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 120, warrantyMonths: 60 },
  { sku: 'PSU-FSP-VITA750', name: 'Nguồn FSP VITA GM 750W 80 Plus Gold ATX 3.1 Full Modular', brand: 'FSP', series: 'VITA GM', model: 'VITA-750GM', price: 2590000, wattage: 750, efficiencyRating: '80 Plus Gold', atxVersion: 'ATX 3.1', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 120, warrantyMonths: 120 },
  { sku: 'PSU-SPF-LEADEX750', name: 'Nguồn Super Flower Leadex VII XG 750W Gold ATX 3.0', brand: 'Super Flower', series: 'Leadex VII', model: 'SF-750F14XG', price: 3190000, wattage: 750, efficiencyRating: '80 Plus Gold', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 140, warrantyMonths: 120 },
  { sku: 'PSU-TMT-GF3-750', name: 'Nguồn Thermaltake Toughpower GF3 750W Gold ATX 3.0', brand: 'Thermaltake', series: 'Toughpower GF3', model: 'PS-TPD-0750FNFAG', price: 2890000, wattage: 750, efficiencyRating: '80 Plus Gold', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 135, warrantyMonths: 120 },

  // === 850W - 1000W (18 models) ===
  { sku: 'PSU-CRS-RM850E', name: 'Nguồn Corsair RM850e 850W 80 Plus Gold ATX 3.0 Full Modular', brand: 'Corsair', series: 'RMe', model: 'CP-9020263-NA', price: 3390000, wattage: 850, efficiencyRating: '80 Plus Gold', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 120, warrantyMonths: 84 },
  { sku: 'PSU-CRS-RM850X-SH', name: 'Nguồn Corsair RM850x SHIFT 850W 80 Plus Gold ATX 3.0', brand: 'Corsair', series: 'RMx SHIFT', model: 'CP-9020252-NA', price: 3890000, wattage: 850, efficiencyRating: '80 Plus Gold', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 140, warrantyMonths: 120 },
  { sku: 'PSU-MSI-A850GL', name: 'Nguồn MSI MAG A850GL PCIE5 850W 80 Plus Gold Full Modular', brand: 'MSI', series: 'MAG', model: 'MAG A850GL PCIE5', price: 3190000, wattage: 850, efficiencyRating: '80 Plus Gold', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 120, warrantyMonths: 84 },
  { sku: 'PSU-MSI-MPG-A850G', name: 'Nguồn MSI MPG A850G PCIE5 850W 80 Plus Gold Full Modular', brand: 'MSI', series: 'MPG', model: 'MPG A850G PCIE5', price: 3690000, wattage: 850, efficiencyRating: '80 Plus Gold', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 135, warrantyMonths: 120 },
  { sku: 'PSU-ASU-TUF850G', name: 'Nguồn ASUS TUF Gaming 850W 80 Plus Gold ATX 3.0 Full Modular', brand: 'ASUS', series: 'TUF Gaming', model: 'TUF-GAMING-850G', price: 3590000, wattage: 850, efficiencyRating: '80 Plus Gold', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 135, warrantyMonths: 120 },
  { sku: 'PSU-ASU-ROG-850G', name: 'Nguồn ASUS ROG Strix 850W Gold Aura Edition ATX 3.0', brand: 'ASUS', series: 'ROG Strix', model: 'ROG-STRIX-850G-AURA', price: 4790000, wattage: 850, efficiencyRating: '80 Plus Gold', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 135, warrantyMonths: 120 },
  { sku: 'PSU-SSN-GX850', name: 'Nguồn Seasonic Focus GX-850 ATX 3.0 850W Gold Full Modular', brand: 'Seasonic', series: 'Focus GX', model: 'FOCUS-GX-850-ATX30', price: 3990000, wattage: 850, efficiencyRating: '80 Plus Gold', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 135, warrantyMonths: 120 },
  { sku: 'PSU-GIG-UD850GM', name: 'Nguồn Gigabyte UD850GM PG5 850W 80 Plus Gold ATX 3.0', brand: 'Gigabyte', series: 'Ultra Durable', model: 'GP-UD850GM PG5', price: 2990000, wattage: 850, efficiencyRating: '80 Plus Gold', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 120, warrantyMonths: 60 },
  { sku: 'PSU-FSP-HG850', name: 'Nguồn FSP Hydro G PRO 850W 80 Plus Gold ATX 3.0', brand: 'FSP', series: 'Hydro G PRO', model: 'HG2-850,GEN5', price: 3590000, wattage: 850, efficiencyRating: '80 Plus Gold', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 120, warrantyMonths: 120 },
  { sku: 'PSU-SPF-LEADEX850', name: 'Nguồn Super Flower Leadex VII XG 850W Gold ATX 3.0', brand: 'Super Flower', series: 'Leadex VII', model: 'SF-850F14XG', price: 3790000, wattage: 850, efficiencyRating: '80 Plus Gold', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 140, warrantyMonths: 120 },
  { sku: 'PSU-CRS-RM1000E', name: 'Nguồn Corsair RM1000e 1000W 80 Plus Gold ATX 3.0 Full Modular', brand: 'Corsair', series: 'RMe', model: 'CP-9020264-NA', price: 4490000, wattage: 1000, efficiencyRating: '80 Plus Gold', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 120, warrantyMonths: 84 },
  { sku: 'PSU-CRS-RM1000X-SH', name: 'Nguồn Corsair RM1000x SHIFT 1000W 80 Plus Gold ATX 3.0', brand: 'Corsair', series: 'RMx SHIFT', model: 'CP-9020253-NA', price: 5190000, wattage: 1000, efficiencyRating: '80 Plus Gold', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 140, warrantyMonths: 120 },
  { sku: 'PSU-MSI-A1000G', name: 'Nguồn MSI MPG A1000G PCIE5 1000W 80 Plus Gold Full Modular', brand: 'MSI', series: 'MPG', model: 'MPG A1000G PCIE5', price: 4690000, wattage: 1000, efficiencyRating: '80 Plus Gold', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 135, warrantyMonths: 120 },
  { sku: 'PSU-ASU-ROG-1000G', name: 'Nguồn ASUS ROG Strix 1000W Gold Aura Edition ATX 3.0', brand: 'ASUS', series: 'ROG Strix', model: 'ROG-STRIX-1000G-AURA', price: 5490000, wattage: 1000, efficiencyRating: '80 Plus Gold', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 135, warrantyMonths: 120 },
  { sku: 'PSU-SSN-PX1000', name: 'Nguồn Seasonic Vertex PX-1000 1000W 80 Plus Platinum ATX 3.0', brand: 'Seasonic', series: 'Vertex PX', model: 'VERTEX-PX-1000', price: 6290000, wattage: 1000, efficiencyRating: '80 Plus Platinum', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 135, warrantyMonths: 120 },
  { sku: 'PSU-CLM-GX3-1050', name: 'Nguồn Cooler Master MWE Gold 1050 V2 ATX 3.0 Full Modular', brand: 'Cooler Master', series: 'MWE Gold', model: 'MPE-A501-AFCAG-3', price: 4390000, wattage: 1050, efficiencyRating: '80 Plus Gold', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 140, warrantyMonths: 60 },
  { sku: 'PSU-FSP-HG1000', name: 'Nguồn FSP Hydro G PRO 1000W 80 Plus Gold ATX 3.0', brand: 'FSP', series: 'Hydro G PRO', model: 'HG2-1000,GEN5', price: 4490000, wattage: 1000, efficiencyRating: '80 Plus Gold', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 120, warrantyMonths: 120 },
  { sku: 'PSU-SPF-LEADEX1000', name: 'Nguồn Super Flower Leadex VII XG 1000W Gold ATX 3.0', brand: 'Super Flower', series: 'Leadex VII', model: 'SF-1000F14XG', price: 4690000, wattage: 1000, efficiencyRating: '80 Plus Gold', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 140, warrantyMonths: 120 },

  // === 1200W - 1600W (8 models) ===
  { sku: 'PSU-CRS-HX1200', name: 'Nguồn Corsair HX1200i 1200W 80 Plus Platinum ATX 3.0', brand: 'Corsair', series: 'HXi', model: 'CP-9020281-NA', price: 7490000, wattage: 1200, efficiencyRating: '80 Plus Platinum', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 140, warrantyMonths: 120 },
  { sku: 'PSU-ASU-THOR1200', name: 'Nguồn ASUS ROG Thor 1200W Platinum II ATX 3.0', brand: 'ASUS', series: 'ROG Thor', model: 'ROG-THOR-1200P2', price: 9490000, wattage: 1200, efficiencyRating: '80 Plus Platinum', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 135, warrantyMonths: 120 },
  { sku: 'PSU-SSN-PX1200', name: 'Nguồn Seasonic Vertex PX-1200 1200W 80 Plus Platinum ATX 3.0', brand: 'Seasonic', series: 'Vertex PX', model: 'VERTEX-PX-1200', price: 7690000, wattage: 1200, efficiencyRating: '80 Plus Platinum', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 135, warrantyMonths: 120 },
  { sku: 'PSU-MSI-MEG1300P', name: 'Nguồn MSI MEG Ai1300P PCIE5 1300W 80 Plus Platinum ATX 3.0', brand: 'MSI', series: 'MEG', model: 'MEG Ai1300P PCIE5', price: 8990000, wattage: 1300, efficiencyRating: '80 Plus Platinum', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 120, warrantyMonths: 120 },
  { sku: 'PSU-SPF-LEADEX1300', name: 'Nguồn Super Flower Leadex VII XG 1300W Gold ATX 3.0', brand: 'Super Flower', series: 'Leadex VII', model: 'SF-1300F14XG', price: 6290000, wattage: 1300, efficiencyRating: '80 Plus Gold', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 140, warrantyMonths: 120 },
  { sku: 'PSU-CRS-HX1500I', name: 'Nguồn Corsair HX1500i 1500W 80 Plus Platinum ATX 3.0', brand: 'Corsair', series: 'HXi', model: 'CP-9020261-NA', price: 8990000, wattage: 1500, efficiencyRating: '80 Plus Platinum', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 140, warrantyMonths: 120 },
  { sku: 'PSU-ASU-THOR1600T', name: 'Nguồn ASUS ROG Thor 1600W Titanium ATX 3.0', brand: 'ASUS', series: 'ROG Thor', model: 'ROG-THOR-1600T', price: 15990000, wattage: 1600, efficiencyRating: '80 Plus Titanium', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 135, warrantyMonths: 120 },
  { sku: 'PSU-SSN-TX1600', name: 'Nguồn Seasonic Prime TX-1600 1600W 80 Plus Titanium ATX 3.0', brand: 'Seasonic', series: 'Prime TX', model: 'PRIME-TX-1600-ATX30', price: 14990000, wattage: 1600, efficiencyRating: '80 Plus Titanium', atxVersion: 'ATX 3.0', pcie5Ready: true, modularType: 'Full Modular', fanSizeMm: 135, warrantyMonths: 144 }
];

export const psusSeed = RAW_PSUS.map((p) =>
  buildCatalogItem({
    sku: p.sku,
    name: p.name,
    brand: p.brand,
    category: 'PSU',
    model: p.model,
    series: p.series,
    price: p.price,
    warrantyMonths: p.warrantyMonths,
    description: `${p.name} công suất thực ${p.wattage}W, chuẩn hiệu suất ${p.efficiencyRating}, ${p.atxVersion}, thiết kế ${p.modularType}, quạt ${p.fanSizeMm}mm.`,
    tags: ['psu', `${p.wattage}w`, p.efficiencyRating.toLowerCase(), p.pcie5Ready ? 'pcie5' : 'atx'],
    specifications: {
      wattage: p.wattage,
      efficiencyRating: p.efficiencyRating,
      cybeneticsRating: null,
      atxVersion: p.atxVersion,
      pcie5Ready: p.pcie5Ready,
      powerConnector12V: p.pcie5Ready ? '12V-2x6 / 12VHPWR' : '6+2-pin PCIe',
      modularType: p.modularType,
      fanSizeMm: p.fanSizeMm,
      dimensions: '150 x 140-180 x 86 mm',
      protections: ['OCP', 'OVP', 'UVP', 'SCP', 'OPP', 'OTP']
    }
  })
);
