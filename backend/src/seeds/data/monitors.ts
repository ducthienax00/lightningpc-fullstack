import { buildCatalogItem } from './helpers';

type MonitorSegment = 'office' | 'gaming' | 'esports' | 'graphic' | 'professional' | 'ultrawide';

interface MonitorDef {
  sku: string;
  name: string;
  brand: string;
  series: string;
  model: string;
  segment: MonitorSegment;
  price: number;
  screenSizeInch: number;
  resolution: '1920x1080' | '2560x1440' | '3440x1440' | '3840x2160';
  refreshRateHz: number;
  panelType: string;
  responseTimeMs: string;
  curved?: boolean;
  gsync?: boolean;
  freesync?: boolean;
}

const RAW_MONITORS: MonitorDef[] = [
  // ASUS (10)
  { sku: 'MON-ASU-VA24EHF', name: 'Màn hình ASUS VA24EHF 24 inch FHD IPS 100Hz', brand: 'ASUS', series: 'Eye Care', model: 'VA24EHF', segment: 'office', price: 2490000, screenSizeInch: 24, resolution: '1920x1080', refreshRateHz: 100, panelType: 'IPS', responseTimeMs: '1ms MPRT', freesync: true },
  { sku: 'MON-ASU-VY279HF', name: 'Màn hình ASUS VY279HF 27 inch FHD IPS 100Hz', brand: 'ASUS', series: 'Eye Care', model: 'VY279HF', segment: 'office', price: 3290000, screenSizeInch: 27, resolution: '1920x1080', refreshRateHz: 100, panelType: 'IPS', responseTimeMs: '1ms MPRT', freesync: true },
  { sku: 'MON-ASU-VG249Q3A', name: 'Màn hình Gaming ASUS TUF VG249Q3A 24 inch FHD IPS 180Hz', brand: 'ASUS', series: 'TUF Gaming', model: 'VG249Q3A', segment: 'gaming', price: 3590000, screenSizeInch: 24, resolution: '1920x1080', refreshRateHz: 180, panelType: 'Fast IPS', responseTimeMs: '1ms GTG', freesync: true },
  { sku: 'MON-ASU-VG27AQ3A', name: 'Màn hình Gaming ASUS TUF VG27AQ3A 27 inch 2K IPS 180Hz', brand: 'ASUS', series: 'TUF Gaming', model: 'VG27AQ3A', segment: 'gaming', price: 6290000, screenSizeInch: 27, resolution: '2560x1440', refreshRateHz: 180, panelType: 'Fast IPS', responseTimeMs: '1ms GTG', gsync: true, freesync: true },
  { sku: 'MON-ASU-VG27AQL3A', name: 'Màn hình Gaming ASUS TUF VG27AQL3A 27 inch 2K IPS 180Hz', brand: 'ASUS', series: 'TUF Gaming', model: 'VG27AQL3A', segment: 'gaming', price: 7290000, screenSizeInch: 27, resolution: '2560x1440', refreshRateHz: 180, panelType: 'Fast IPS', responseTimeMs: '1ms GTG', gsync: true, freesync: true },
  { sku: 'MON-ASU-XG27ACS', name: 'Màn hình Gaming ASUS ROG Strix XG27ACS 27 inch 2K 180Hz', brand: 'ASUS', series: 'ROG Strix', model: 'XG27ACS', segment: 'gaming', price: 7490000, screenSizeInch: 27, resolution: '2560x1440', refreshRateHz: 180, panelType: 'Fast IPS', responseTimeMs: '1ms GTG', gsync: true, freesync: true },
  { sku: 'MON-ASU-PG27AQDM', name: 'Màn hình Gaming ASUS ROG Swift OLED PG27AQDM 27 inch 2K 240Hz', brand: 'ASUS', series: 'ROG Swift', model: 'PG27AQDM', segment: 'esports', price: 22990000, screenSizeInch: 27, resolution: '2560x1440', refreshRateHz: 240, panelType: 'OLED', responseTimeMs: '0.03ms GTG', gsync: true, freesync: true },
  { sku: 'MON-ASU-PG32UCDM', name: 'Màn hình Gaming ASUS ROG Swift OLED PG32UCDM 32 inch 4K 240Hz', brand: 'ASUS', series: 'ROG Swift', model: 'PG32UCDM', segment: 'esports', price: 33990000, screenSizeInch: 32, resolution: '3840x2160', refreshRateHz: 240, panelType: 'QD-OLED', responseTimeMs: '0.03ms GTG', gsync: true, freesync: true },
  { sku: 'MON-ASU-PA278QV', name: 'Màn hình Đồ Họa ASUS ProArt PA278QV 27 inch 2K IPS 75Hz', brand: 'ASUS', series: 'ProArt', model: 'PA278QV', segment: 'graphic', price: 7490000, screenSizeInch: 27, resolution: '2560x1440', refreshRateHz: 75, panelType: 'IPS', responseTimeMs: '5ms GTG' },
  { sku: 'MON-ASU-PA329CV', name: 'Màn hình Đồ Họa ASUS ProArt PA329CV 32 inch 4K IPS 60Hz', brand: 'ASUS', series: 'ProArt', model: 'PA329CV', segment: 'professional', price: 16990000, screenSizeInch: 32, resolution: '3840x2160', refreshRateHz: 60, panelType: 'IPS', responseTimeMs: '5ms GTG' },

  // ACER (7)
  { sku: 'MON-ACR-EK241Y', name: 'Màn hình Acer EK241Y G 24 inch FHD IPS 120Hz', brand: 'Acer', series: 'EK Series', model: 'EK241Y G', segment: 'office', price: 2190000, screenSizeInch: 24, resolution: '1920x1080', refreshRateHz: 120, panelType: 'IPS', responseTimeMs: '1ms VRB', freesync: true },
  { sku: 'MON-ACR-KG240Y', name: 'Màn hình Gaming Acer Nitro KG240Y X1 24 inch FHD IPS 200Hz', brand: 'Acer', series: 'Nitro', model: 'KG240Y X1', segment: 'gaming', price: 3290000, screenSizeInch: 24, resolution: '1920x1080', refreshRateHz: 200, panelType: 'IPS', responseTimeMs: '0.5ms', freesync: true },
  { sku: 'MON-ACR-VG271U', name: 'Màn hình Gaming Acer Nitro VG271U M3 27 inch 2K IPS 180Hz', brand: 'Acer', series: 'Nitro', model: 'VG271U M3', segment: 'gaming', price: 4990000, screenSizeInch: 27, resolution: '2560x1440', refreshRateHz: 180, panelType: 'IPS', responseTimeMs: '1ms VRB', freesync: true },
  { sku: 'MON-ACR-XV272U', name: 'Màn hình Gaming Acer Nitro XV272U V3 27 inch 2K IPS 180Hz', brand: 'Acer', series: 'Nitro', model: 'XV272U V3', segment: 'gaming', price: 5990000, screenSizeInch: 27, resolution: '2560x1440', refreshRateHz: 180, panelType: 'Agile-Splendor IPS', responseTimeMs: '0.5ms', freesync: true },
  { sku: 'MON-ACR-XV275K', name: 'Màn hình Gaming Acer Nitro XV275K P3 27 inch 4K MiniLED 160Hz', brand: 'Acer', series: 'Nitro', model: 'XV275K P3', segment: 'professional', price: 14990000, screenSizeInch: 27, resolution: '3840x2160', refreshRateHz: 160, panelType: 'MiniLED IPS', responseTimeMs: '1ms', freesync: true },
  { sku: 'MON-ACR-XB273K', name: 'Màn hình Gaming Acer Predator XB273K V3 27 inch 4K IPS 160Hz', brand: 'Acer', series: 'Predator', model: 'XB273K V3', segment: 'gaming', price: 12990000, screenSizeInch: 27, resolution: '3840x2160', refreshRateHz: 160, panelType: 'IPS', responseTimeMs: '0.5ms', freesync: true },
  { sku: 'MON-ACR-X34V', name: 'Màn hình Cong Acer Predator X34 V 34 inch UWQHD OLED 175Hz', brand: 'Acer', series: 'Predator', model: 'X34 V', segment: 'ultrawide', price: 25990000, screenSizeInch: 34, resolution: '3440x1440', refreshRateHz: 175, panelType: 'QD-OLED', responseTimeMs: '0.1ms', curved: true, freesync: true },

  // LG (9)
  { sku: 'MON-LG-24MR400', name: 'Màn hình LG 24MR400-B 24 inch FHD IPS 100Hz', brand: 'LG', series: 'Full HD', model: '24MR400-B', segment: 'office', price: 2390000, screenSizeInch: 24, resolution: '1920x1080', refreshRateHz: 100, panelType: 'IPS', responseTimeMs: '5ms', freesync: true },
  { sku: 'MON-LG-27MR400', name: 'Màn hình LG 27MR400-B 27 inch FHD IPS 100Hz', brand: 'LG', series: 'Full HD', model: '27MR400-B', segment: 'office', price: 3190000, screenSizeInch: 27, resolution: '1920x1080', refreshRateHz: 100, panelType: 'IPS', responseTimeMs: '5ms', freesync: true },
  { sku: 'MON-LG-24GS60F', name: 'Màn hình Gaming LG UltraGear 24GS60F-B 24 inch FHD IPS 180Hz', brand: 'LG', series: 'UltraGear', model: '24GS60F-B', segment: 'gaming', price: 3690000, screenSizeInch: 24, resolution: '1920x1080', refreshRateHz: 180, panelType: 'IPS', responseTimeMs: '1ms GTG', gsync: true, freesync: true },
  { sku: 'MON-LG-27GS75Q', name: 'Màn hình Gaming LG UltraGear 27GS75Q-B 27 inch 2K IPS 180Hz', brand: 'LG', series: 'UltraGear', model: '27GS75Q-B', segment: 'gaming', price: 6690000, screenSizeInch: 27, resolution: '2560x1440', refreshRateHz: 180, panelType: 'IPS', responseTimeMs: '1ms GTG', gsync: true, freesync: true },
  { sku: 'MON-LG-27GR95QE', name: 'Màn hình Gaming LG UltraGear 27GR95QE-B 27 inch 2K OLED 240Hz', brand: 'LG', series: 'UltraGear', model: '27GR95QE-B', segment: 'esports', price: 19990000, screenSizeInch: 27, resolution: '2560x1440', refreshRateHz: 240, panelType: 'OLED', responseTimeMs: '0.03ms GTG', gsync: true, freesync: true },
  { sku: 'MON-LG-32GS95UE', name: 'Màn hình Gaming LG UltraGear 32GS95UE-B 32 inch 4K OLED 240Hz', brand: 'LG', series: 'UltraGear', model: '32GS95UE-B', segment: 'esports', price: 31990000, screenSizeInch: 32, resolution: '3840x2160', refreshRateHz: 240, panelType: 'WOLED', responseTimeMs: '0.03ms GTG', gsync: true, freesync: true },
  { sku: 'MON-LG-34WP65C', name: 'Màn hình Cong LG UltraWide 34WP65C-B 34 inch UWQHD VA 160Hz', brand: 'LG', series: 'UltraWide', model: '34WP65C-B', segment: 'ultrawide', price: 8990000, screenSizeInch: 34, resolution: '3440x1440', refreshRateHz: 160, panelType: 'VA', responseTimeMs: '1ms MBR', curved: true, freesync: true },
  { sku: 'MON-LG-27UP850N', name: 'Màn hình Đồ Họa LG 27UP850N-W 27 inch 4K IPS USB-C', brand: 'LG', series: 'UHD 4K', model: '27UP850N-W', segment: 'graphic', price: 9490000, screenSizeInch: 27, resolution: '3840x2160', refreshRateHz: 60, panelType: 'IPS', responseTimeMs: '5ms GTG', freesync: true },
  { sku: 'MON-LG-32UN880K', name: 'Màn hình LG Ergo 32UN880K-B 32 inch 4K IPS', brand: 'LG', series: 'Ergo', model: '32UN880K-B', segment: 'professional', price: 14990000, screenSizeInch: 32, resolution: '3840x2160', refreshRateHz: 60, panelType: 'IPS', responseTimeMs: '5ms GTG', freesync: true },

  // SAMSUNG (9)
  { sku: 'MON-SAM-S24C310', name: 'Màn hình Samsung Essential S3 S24C310 24 inch FHD IPS 75Hz', brand: 'Samsung', series: 'Essential S3', model: 'LS24C310EAEXXV', segment: 'office', price: 2290000, screenSizeInch: 24, resolution: '1920x1080', refreshRateHz: 75, panelType: 'IPS', responseTimeMs: '5ms', freesync: true },
  { sku: 'MON-SAM-S27C310', name: 'Màn hình Samsung Essential S3 S27C310 27 inch FHD IPS 75Hz', brand: 'Samsung', series: 'Essential S3', model: 'LS27C310EAEXXV', segment: 'office', price: 3090000, screenSizeInch: 27, resolution: '1920x1080', refreshRateHz: 75, panelType: 'IPS', responseTimeMs: '5ms', freesync: true },
  { sku: 'MON-SAM-G3-24', name: 'Màn hình Gaming Samsung Odyssey G3 G30D 24 inch FHD VA 180Hz', brand: 'Samsung', series: 'Odyssey G3', model: 'LS24DG300EEXXV', segment: 'gaming', price: 3290000, screenSizeInch: 24, resolution: '1920x1080', refreshRateHz: 180, panelType: 'VA', responseTimeMs: '1ms MPRT', freesync: true },
  { sku: 'MON-SAM-G4-25', name: 'Màn hình Gaming Samsung Odyssey G4 25 inch FHD IPS 240Hz', brand: 'Samsung', series: 'Odyssey G4', model: 'LS25BG400EEXXV', segment: 'esports', price: 5490000, screenSizeInch: 25, resolution: '1920x1080', refreshRateHz: 240, panelType: 'IPS', responseTimeMs: '1ms GTG', gsync: true, freesync: true },
  { sku: 'MON-SAM-G5-27', name: 'Màn hình Gaming Samsung Odyssey G5 G50D 27 inch 2K IPS 180Hz', brand: 'Samsung', series: 'Odyssey G5', model: 'LS27DG500EEXXV', segment: 'gaming', price: 6290000, screenSizeInch: 27, resolution: '2560x1440', refreshRateHz: 180, panelType: 'Fast IPS', responseTimeMs: '1ms GTG', freesync: true },
  { sku: 'MON-SAM-G6-OLED', name: 'Màn hình Gaming Samsung Odyssey OLED G6 27 inch 2K 360Hz', brand: 'Samsung', series: 'Odyssey OLED G6', model: 'LS27DG602SEXXV', segment: 'esports', price: 21990000, screenSizeInch: 27, resolution: '2560x1440', refreshRateHz: 360, panelType: 'QD-OLED', responseTimeMs: '0.03ms GTG', freesync: true },
  { sku: 'MON-SAM-G8-34', name: 'Màn hình Cong Samsung Odyssey OLED G8 34 inch UWQHD 175Hz', brand: 'Samsung', series: 'Odyssey OLED G8', model: 'LS34BG850SEXXV', segment: 'ultrawide', price: 24990000, screenSizeInch: 34, resolution: '3440x1440', refreshRateHz: 175, panelType: 'QD-OLED', responseTimeMs: '0.03ms GTG', curved: true, freesync: true },
  { sku: 'MON-SAM-G8-32', name: 'Màn hình Gaming Samsung Odyssey OLED G8 32 inch 4K 240Hz', brand: 'Samsung', series: 'Odyssey OLED G8', model: 'LS32DG802SEXXV', segment: 'esports', price: 29990000, screenSizeInch: 32, resolution: '3840x2160', refreshRateHz: 240, panelType: 'QD-OLED', responseTimeMs: '0.03ms GTG', freesync: true },
  { sku: 'MON-SAM-S8-27', name: 'Màn hình Samsung ViewFinity S8 S80D 27 inch 4K IPS 60Hz', brand: 'Samsung', series: 'ViewFinity S8', model: 'LS27D800UAEXXV', segment: 'graphic', price: 8990000, screenSizeInch: 27, resolution: '3840x2160', refreshRateHz: 60, panelType: 'IPS', responseTimeMs: '5ms' },

  // MSI, AOC, VIEWSONIC, GIGABYTE, PHILIPS, DELL, BENQ (55 models)
  { sku: 'MON-MSI-PRO-MP243X', name: 'Màn hình MSI PRO MP243X 24 inch FHD IPS 100Hz', brand: 'MSI', series: 'PRO', model: 'PRO MP243X', segment: 'office', price: 2290000, screenSizeInch: 24, resolution: '1920x1080', refreshRateHz: 100, panelType: 'IPS', responseTimeMs: '1ms MPRT' },
  { sku: 'MON-MSI-PRO-MP273A', name: 'Màn hình MSI PRO MP273A 27 inch FHD IPS 100Hz', brand: 'MSI', series: 'PRO', model: 'PRO MP273A', segment: 'office', price: 2990000, screenSizeInch: 27, resolution: '1920x1080', refreshRateHz: 100, panelType: 'IPS', responseTimeMs: '1ms MPRT' },
  { sku: 'MON-MSI-G244F-E2', name: 'Màn hình Gaming MSI G244F E2 24 inch FHD Rapid IPS 180Hz', brand: 'MSI', series: 'G Series', model: 'G244F E2', segment: 'gaming', price: 3290000, screenSizeInch: 24, resolution: '1920x1080', refreshRateHz: 180, panelType: 'Rapid IPS', responseTimeMs: '1ms GTG', freesync: true },
  { sku: 'MON-MSI-G274QPF-E2', name: 'Màn hình Gaming MSI G274QPF E2 27 inch 2K Rapid IPS 180Hz', brand: 'MSI', series: 'G Series', model: 'G274QPF E2', segment: 'gaming', price: 5990000, screenSizeInch: 27, resolution: '2560x1440', refreshRateHz: 180, panelType: 'Rapid IPS', responseTimeMs: '1ms GTG', freesync: true },
  { sku: 'MON-MSI-MAG274QRF', name: 'Màn hình Gaming MSI MAG 274QRF QD E2 27 inch 2K 180Hz', brand: 'MSI', series: 'MAG', model: 'MAG 274QRF QD E2', segment: 'gaming', price: 7990000, screenSizeInch: 27, resolution: '2560x1440', refreshRateHz: 180, panelType: 'Rapid IPS Quantum Dot', responseTimeMs: '1ms GTG', freesync: true },
  { sku: 'MON-MSI-MPG271QRX', name: 'Màn hình Gaming MSI MPG 271QRX QD-OLED 27 inch 2K 360Hz', brand: 'MSI', series: 'MPG', model: 'MPG 271QRX QD-OLED', segment: 'esports', price: 22990000, screenSizeInch: 27, resolution: '2560x1440', refreshRateHz: 360, panelType: 'QD-OLED', responseTimeMs: '0.03ms GTG', freesync: true },
  { sku: 'MON-MSI-MPG321URX', name: 'Màn hình Gaming MSI MPG 321URX QD-OLED 32 inch 4K 240Hz', brand: 'MSI', series: 'MPG', model: 'MPG 321URX QD-OLED', segment: 'esports', price: 29990000, screenSizeInch: 32, resolution: '3840x2160', refreshRateHz: 240, panelType: 'QD-OLED', responseTimeMs: '0.03ms GTG', freesync: true },
  { sku: 'MON-MSI-MAG341CQP', name: 'Màn hình Cong MSI MAG 341CQP QD-OLED 34 inch UWQHD 175Hz', brand: 'MSI', series: 'MAG', model: 'MAG 341CQP QD-OLED', segment: 'ultrawide', price: 23990000, screenSizeInch: 34, resolution: '3440x1440', refreshRateHz: 175, panelType: 'QD-OLED', responseTimeMs: '0.03ms GTG', curved: true, freesync: true },
  { sku: 'MON-AOC-24B2XH', name: 'Màn hình AOC 24B2XH 24 inch FHD IPS 75Hz', brand: 'AOC', series: 'B2', model: '24B2XH', segment: 'office', price: 1990000, screenSizeInch: 24, resolution: '1920x1080', refreshRateHz: 75, panelType: 'IPS', responseTimeMs: '7ms' },
  { sku: 'MON-AOC-24G4E', name: 'Màn hình Gaming AOC 24G4E 24 inch FHD Fast IPS 180Hz', brand: 'AOC', series: 'G4', model: '24G4E', segment: 'gaming', price: 2990000, screenSizeInch: 24, resolution: '1920x1080', refreshRateHz: 180, panelType: 'Fast IPS', responseTimeMs: '0.5ms MPRT', freesync: true },
  { sku: 'MON-AOC-24G4', name: 'Màn hình Gaming AOC 24G4 24 inch FHD Fast IPS 180Hz Pivot', brand: 'AOC', series: 'G4', model: '24G4', segment: 'gaming', price: 3490000, screenSizeInch: 24, resolution: '1920x1080', refreshRateHz: 180, panelType: 'Fast IPS', responseTimeMs: '0.5ms MPRT', gsync: true, freesync: true },
  { sku: 'MON-AOC-Q27G4', name: 'Màn hình Gaming AOC Q27G4 27 inch 2K Fast IPS 180Hz', brand: 'AOC', series: 'G4', model: 'Q27G4', segment: 'gaming', price: 5490000, screenSizeInch: 27, resolution: '2560x1440', refreshRateHz: 180, panelType: 'Fast IPS', responseTimeMs: '1ms GTG', freesync: true },
  { sku: 'MON-AOC-Q27G3XMN', name: 'Màn hình Gaming AOC Q27G3XMN 27 inch 2K MiniLED VA 180Hz', brand: 'AOC', series: 'G3', model: 'Q27G3XMN', segment: 'gaming', price: 7990000, screenSizeInch: 27, resolution: '2560x1440', refreshRateHz: 180, panelType: 'MiniLED VA', responseTimeMs: '1ms GTG', freesync: true },
  { sku: 'MON-AOC-CU34G2XP', name: 'Màn hình Cong AOC CU34G2XP 34 inch UWQHD VA 180Hz', brand: 'AOC', series: 'G2', model: 'CU34G2XP', segment: 'ultrawide', price: 8490000, screenSizeInch: 34, resolution: '3440x1440', refreshRateHz: 180, panelType: 'VA', responseTimeMs: '1ms MPRT', curved: true, freesync: true },
  { sku: 'MON-AOC-AG276QZD2', name: 'Màn hình Gaming AOC AGON PRO AG276QZD2 27 inch 2K QD-OLED 240Hz', brand: 'AOC', series: 'AGON PRO', model: 'AG276QZD2', segment: 'esports', price: 17990000, screenSizeInch: 27, resolution: '2560x1440', refreshRateHz: 240, panelType: 'QD-OLED', responseTimeMs: '0.03ms GTG', freesync: true },
  { sku: 'MON-VWS-VA2432', name: 'Màn hình ViewSonic VA2432-H 24 inch FHD IPS 100Hz', brand: 'ViewSonic', series: 'VA', model: 'VA2432-H', segment: 'office', price: 2190000, screenSizeInch: 24, resolution: '1920x1080', refreshRateHz: 100, panelType: 'IPS', responseTimeMs: '1ms MPRT' },
  { sku: 'MON-VWS-VA2732', name: 'Màn hình ViewSonic VA2732-H 27 inch FHD IPS 100Hz', brand: 'ViewSonic', series: 'VA', model: 'VA2732-H', segment: 'office', price: 2890000, screenSizeInch: 27, resolution: '1920x1080', refreshRateHz: 100, panelType: 'IPS', responseTimeMs: '1ms MPRT' },
  { sku: 'MON-VWS-VX2428J', name: 'Màn hình Gaming ViewSonic VX2428J 24 inch FHD Fast IPS 180Hz', brand: 'ViewSonic', series: 'VX', model: 'VX2428J', segment: 'gaming', price: 3390000, screenSizeInch: 24, resolution: '1920x1080', refreshRateHz: 180, panelType: 'Fast IPS', responseTimeMs: '0.5ms MPRT', freesync: true },
  { sku: 'MON-VWS-VX2728J-2K', name: 'Màn hình Gaming ViewSonic VX2728J-2K 27 inch 2K Fast IPS 180Hz', brand: 'ViewSonic', series: 'VX', model: 'VX2728J-2K', segment: 'gaming', price: 5690000, screenSizeInch: 27, resolution: '2560x1440', refreshRateHz: 180, panelType: 'Fast IPS', responseTimeMs: '0.5ms MPRT', freesync: true },
  { sku: 'MON-VWS-VX2758A-2K', name: 'Màn hình Gaming ViewSonic VX2758A-2K-PRO-3 27 inch 2K 240Hz', brand: 'ViewSonic', series: 'VX', model: 'VX2758A-2K-PRO-3', segment: 'esports', price: 6990000, screenSizeInch: 27, resolution: '2560x1440', refreshRateHz: 240, panelType: 'IPS', responseTimeMs: '1ms MPRT', freesync: true },
  { sku: 'MON-VWS-VP2756-4K', name: 'Màn hình Đồ Họa ViewSonic ColorPro VP2756-4K 27 inch 4K IPS 60Hz', brand: 'ViewSonic', series: 'ColorPro', model: 'VP2756-4K', segment: 'graphic', price: 11990000, screenSizeInch: 27, resolution: '3840x2160', refreshRateHz: 60, panelType: 'IPS', responseTimeMs: '5ms' },
  { sku: 'MON-VWS-XG2431', name: 'Màn hình Esports ViewSonic OMNI XG2431 24 inch FHD IPS 240Hz', brand: 'ViewSonic', series: 'OMNI', model: 'XG2431', segment: 'esports', price: 6990000, screenSizeInch: 24, resolution: '1920x1080', refreshRateHz: 240, panelType: 'Fast IPS', responseTimeMs: '0.5ms', freesync: true },
  { sku: 'MON-GIG-G24F2', name: 'Màn hình Gaming Gigabyte G24F 2 24 inch FHD SS IPS 180Hz', brand: 'Gigabyte', series: 'G Series', model: 'G24F 2', segment: 'gaming', price: 3490000, screenSizeInch: 24, resolution: '1920x1080', refreshRateHz: 180, panelType: 'SS IPS', responseTimeMs: '1ms MPRT', freesync: true },
  { sku: 'MON-GIG-GS27QA', name: 'Màn hình Gaming Gigabyte GS27QA 27 inch 2K SS IPS 180Hz', brand: 'Gigabyte', series: 'GS Series', model: 'GS27QA', segment: 'gaming', price: 5290000, screenSizeInch: 27, resolution: '2560x1440', refreshRateHz: 180, panelType: 'SS IPS', responseTimeMs: '1ms MPRT', freesync: true },
  { sku: 'MON-GIG-M27Q', name: 'Màn hình Gaming Gigabyte M27Q (rev 2.0) 27 inch 2K SS IPS 170Hz KVM', brand: 'Gigabyte', series: 'M Series', model: 'M27Q-P2', segment: 'gaming', price: 6490000, screenSizeInch: 27, resolution: '2560x1440', refreshRateHz: 170, panelType: 'SS IPS', responseTimeMs: '1ms MPRT', freesync: true },
  { sku: 'MON-GIG-M27QX', name: 'Màn hình Gaming Gigabyte M27Q X 27 inch 2K SS IPS 240Hz', brand: 'Gigabyte', series: 'M Series', model: 'M27Q X', segment: 'esports', price: 8990000, screenSizeInch: 27, resolution: '2560x1440', refreshRateHz: 240, panelType: 'SS IPS', responseTimeMs: '1ms GTG', freesync: true },
  { sku: 'MON-GIG-M28U', name: 'Màn hình Gaming Gigabyte M28U 28 inch 4K SS IPS 144Hz', brand: 'Gigabyte', series: 'M Series', model: 'M28U', segment: 'gaming', price: 11990000, screenSizeInch: 28, resolution: '3840x2160', refreshRateHz: 144, panelType: 'SS IPS', responseTimeMs: '1ms GTG', freesync: true },
  { sku: 'MON-GIG-MO34WQC2', name: 'Màn hình Cong Gigabyte MO34WQC2 34 inch UWQHD QD-OLED 240Hz', brand: 'Gigabyte', series: 'OLED', model: 'MO34WQC2', segment: 'ultrawide', price: 24990000, screenSizeInch: 34, resolution: '3440x1440', refreshRateHz: 240, panelType: 'QD-OLED', responseTimeMs: '0.03ms GTG', curved: true, freesync: true },
  { sku: 'MON-GIG-FO27Q3', name: 'Màn hình Gaming Gigabyte AORUS FO27Q3 27 inch 2K QD-OLED 360Hz', brand: 'Gigabyte', series: 'AORUS', model: 'FO27Q3', segment: 'esports', price: 23990000, screenSizeInch: 27, resolution: '2560x1440', refreshRateHz: 360, panelType: 'QD-OLED', responseTimeMs: '0.03ms GTG', freesync: true },
  { sku: 'MON-GIG-FO32U2P', name: 'Màn hình Gaming Gigabyte AORUS FO32U2P 32 inch 4K QD-OLED 240Hz', brand: 'Gigabyte', series: 'AORUS', model: 'FO32U2P', segment: 'esports', price: 32990000, screenSizeInch: 32, resolution: '3840x2160', refreshRateHz: 240, panelType: 'QD-OLED', responseTimeMs: '0.03ms GTG', freesync: true },
  { sku: 'MON-PHL-24E1N1100A', name: 'Màn hình Philips 24E1N1100A 24 inch FHD IPS 100Hz', brand: 'Philips', series: '1000 Series', model: '24E1N1100A', segment: 'office', price: 2190000, screenSizeInch: 24, resolution: '1920x1080', refreshRateHz: 100, panelType: 'IPS', responseTimeMs: '1ms MPRT' },
  { sku: 'MON-PHL-27E1N1100A', name: 'Màn hình Philips 27E1N1100A 27 inch FHD IPS 100Hz', brand: 'Philips', series: '1000 Series', model: '27E1N1100A', segment: 'office', price: 2990000, screenSizeInch: 27, resolution: '1920x1080', refreshRateHz: 100, panelType: 'IPS', responseTimeMs: '1ms MPRT' },
  { sku: 'MON-PHL-24M2N3200S', name: 'Màn hình Gaming Philips Evnia 24M2N3200S 24 inch FHD IPS 180Hz', brand: 'Philips', series: 'Evnia', model: '24M2N3200S', segment: 'gaming', price: 3290000, screenSizeInch: 24, resolution: '1920x1080', refreshRateHz: 180, panelType: 'Fast IPS', responseTimeMs: '0.5ms', freesync: true },
  { sku: 'MON-PHL-27M2N5500', name: 'Màn hình Gaming Philips Evnia 27M2N5500 27 inch 2K IPS 180Hz', brand: 'Philips', series: 'Evnia', model: '27M2N5500', segment: 'gaming', price: 5790000, screenSizeInch: 27, resolution: '2560x1440', refreshRateHz: 180, panelType: 'Fast IPS', responseTimeMs: '1ms GTG', freesync: true },
  { sku: 'MON-PHL-34M2C8600', name: 'Màn hình Cong Philips Evnia 34M2C8600 34 inch UWQHD QD-OLED 175Hz', brand: 'Philips', series: 'Evnia', model: '34M2C8600', segment: 'ultrawide', price: 23990000, screenSizeInch: 34, resolution: '3440x1440', refreshRateHz: 175, panelType: 'QD-OLED', responseTimeMs: '0.1ms', curved: true, freesync: true },
  { sku: 'MON-PHL-27E1N1900AE', name: 'Màn hình Philips 27E1N1900AE 27 inch 4K IPS 60Hz USB-C', brand: 'Philips', series: '1000 Series', model: '27E1N1900AE', segment: 'graphic', price: 6990000, screenSizeInch: 27, resolution: '3840x2160', refreshRateHz: 60, panelType: 'IPS', responseTimeMs: '4ms GTG' },
  { sku: 'MON-DEL-S2425H', name: 'Màn hình Dell S2425H 24 inch FHD IPS 100Hz', brand: 'Dell', series: 'S Series', model: 'S2425H', segment: 'office', price: 3290000, screenSizeInch: 24, resolution: '1920x1080', refreshRateHz: 100, panelType: 'IPS', responseTimeMs: '4ms GTG' },
  { sku: 'MON-DEL-P2425H', name: 'Màn hình Dell P2425H 24 inch FHD IPS 100Hz Pivot', brand: 'Dell', series: 'P Series', model: 'P2425H', segment: 'office', price: 4290000, screenSizeInch: 24, resolution: '1920x1080', refreshRateHz: 100, panelType: 'IPS', responseTimeMs: '5ms GTG' },
  { sku: 'MON-DEL-P2725H', name: 'Màn hình Dell P2725H 27 inch FHD IPS 100Hz Pivot', brand: 'Dell', series: 'P Series', model: 'P2725H', segment: 'office', price: 5490000, screenSizeInch: 27, resolution: '1920x1080', refreshRateHz: 100, panelType: 'IPS', responseTimeMs: '5ms GTG' },
  { sku: 'MON-DEL-U2424H', name: 'Màn hình Đồ Họa Dell UltraSharp U2424H 24 inch FHD IPS 120Hz', brand: 'Dell', series: 'UltraSharp', model: 'U2424H', segment: 'graphic', price: 6490000, screenSizeInch: 24, resolution: '1920x1080', refreshRateHz: 120, panelType: 'IPS Black', responseTimeMs: '5ms GTG' },
  { sku: 'MON-DEL-U2724D', name: 'Màn hình Đồ Họa Dell UltraSharp U2724D 27 inch 2K IPS Black 120Hz', brand: 'Dell', series: 'UltraSharp', model: 'U2724D', segment: 'professional', price: 11490000, screenSizeInch: 27, resolution: '2560x1440', refreshRateHz: 120, panelType: 'IPS Black', responseTimeMs: '5ms GTG' },
  { sku: 'MON-DEL-U2723QE', name: 'Màn hình Đồ Họa Dell UltraSharp U2723QE 27 inch 4K IPS Black USB-C', brand: 'Dell', series: 'UltraSharp', model: 'U2723QE', segment: 'professional', price: 13990000, screenSizeInch: 27, resolution: '3840x2160', refreshRateHz: 60, panelType: 'IPS Black', responseTimeMs: '5ms GTG' },
  { sku: 'MON-DEL-U3223QE', name: 'Màn hình Đồ Họa Dell UltraSharp U3223QE 32 inch 4K IPS Black', brand: 'Dell', series: 'UltraSharp', model: 'U3223QE', segment: 'professional', price: 19990000, screenSizeInch: 32, resolution: '3840x2160', refreshRateHz: 60, panelType: 'IPS Black', responseTimeMs: '5ms GTG' },
  { sku: 'MON-DEL-G2724D', name: 'Màn hình Gaming Dell G2724D 27 inch 2K Fast IPS 165Hz', brand: 'Dell', series: 'G Series', model: 'G2724D', segment: 'gaming', price: 6990000, screenSizeInch: 27, resolution: '2560x1440', refreshRateHz: 165, panelType: 'Fast IPS', responseTimeMs: '1ms GTG', gsync: true, freesync: true },
  { sku: 'MON-DEL-AW2725DF', name: 'Màn hình Gaming Dell Alienware AW2725DF 27 inch 2K QD-OLED 360Hz', brand: 'Dell', series: 'Alienware', model: 'AW2725DF', segment: 'esports', price: 22990000, screenSizeInch: 27, resolution: '2560x1440', refreshRateHz: 360, panelType: 'QD-OLED', responseTimeMs: '0.03ms GTG', freesync: true },
  { sku: 'MON-DEL-AW3423DWF', name: 'Màn hình Cong Dell Alienware AW3423DWF 34 inch UWQHD QD-OLED 165Hz', brand: 'Dell', series: 'Alienware', model: 'AW3423DWF', segment: 'ultrawide', price: 21990000, screenSizeInch: 34, resolution: '3440x1440', refreshRateHz: 165, panelType: 'QD-OLED', responseTimeMs: '0.1ms GTG', curved: true, freesync: true },
  { sku: 'MON-BNQ-GW2490', name: 'Màn hình BenQ GW2490 24 inch FHD IPS 100Hz', brand: 'BenQ', series: 'GW Series', model: 'GW2490', segment: 'office', price: 2490000, screenSizeInch: 24, resolution: '1920x1080', refreshRateHz: 100, panelType: 'IPS', responseTimeMs: '5ms' },
  { sku: 'MON-BNQ-EX2510S', name: 'Màn hình Gaming BenQ MOBIUZ EX2510S 25 inch FHD IPS 165Hz', brand: 'BenQ', series: 'MOBIUZ', model: 'EX2510S', segment: 'gaming', price: 4690000, screenSizeInch: 25, resolution: '1920x1080', refreshRateHz: 165, panelType: 'IPS', responseTimeMs: '1ms MPRT', freesync: true },
  { sku: 'MON-BNQ-EX2710Q', name: 'Màn hình Gaming BenQ MOBIUZ EX2710Q 27 inch 2K IPS 165Hz', brand: 'BenQ', series: 'MOBIUZ', model: 'EX2710Q', segment: 'gaming', price: 7990000, screenSizeInch: 27, resolution: '2560x1440', refreshRateHz: 165, panelType: 'IPS', responseTimeMs: '1ms MPRT', freesync: true },
  { sku: 'MON-BNQ-XL2546X', name: 'Màn hình Esports BenQ ZOWIE XL2546X 24.5 inch FHD Fast TN 240Hz DyAc 2', brand: 'BenQ', series: 'ZOWIE', model: 'XL2546X', segment: 'esports', price: 11990000, screenSizeInch: 24.5, resolution: '1920x1080', refreshRateHz: 240, panelType: 'Fast TN', responseTimeMs: '0.5ms' },
  { sku: 'MON-BNQ-XL2566K', name: 'Màn hình Esports BenQ ZOWIE XL2566K 24.5 inch FHD Fast TN 360Hz DyAc+', brand: 'BenQ', series: 'ZOWIE', model: 'XL2566K', segment: 'esports', price: 15990000, screenSizeInch: 24.5, resolution: '1920x1080', refreshRateHz: 360, panelType: 'Fast TN', responseTimeMs: '0.5ms' },
  { sku: 'MON-BNQ-PD2705U', name: 'Màn hình Đồ Họa BenQ PD2705U 27 inch 4K IPS USB-C', brand: 'BenQ', series: 'DesignVue', model: 'PD2705U', segment: 'graphic', price: 12990000, screenSizeInch: 27, resolution: '3840x2160', refreshRateHz: 60, panelType: 'IPS', responseTimeMs: '5ms' },
  { sku: 'MON-BNQ-SW272U', name: 'Màn hình Chuyên Nghiệp BenQ SW272U 27 inch 4K IPS 99% AdobeRGB', brand: 'BenQ', series: 'PhotoVue', model: 'SW272U', segment: 'professional', price: 36990000, screenSizeInch: 27, resolution: '3840x2160', refreshRateHz: 60, panelType: 'IPS', responseTimeMs: '5ms' },
  { sku: 'MON-DEL-U3425WE', name: 'Màn hình Cong Dell UltraSharp U3425WE 34 inch UWQHD IPS Black 120Hz', brand: 'Dell', series: 'UltraSharp', model: 'U3425WE', segment: 'ultrawide', price: 21490000, screenSizeInch: 34, resolution: '3440x1440', refreshRateHz: 120, panelType: 'IPS Black', responseTimeMs: '5ms', curved: true },
  { sku: 'MON-ASU-PG27AQN', name: 'Màn hình Esports ASUS ROG Swift PG27AQN 27 inch 2K Ultrafast IPS 360Hz', brand: 'ASUS', series: 'ROG Swift', model: 'PG27AQN', segment: 'esports', price: 23990000, screenSizeInch: 27, resolution: '2560x1440', refreshRateHz: 360, panelType: 'Ultrafast IPS', responseTimeMs: '1ms GTG', gsync: true }
];

export const monitorsSeed = RAW_MONITORS.map((m) =>
  buildCatalogItem({
    sku: m.sku,
    name: m.name,
    brand: m.brand,
    category: 'Monitor',
    model: m.model,
    series: m.series,
    price: m.price,
    warrantyMonths: 36,
    description: `${m.name}, tấm nền ${m.panelType}, độ phân giải ${m.resolution}, tần số quét ${m.refreshRateHz}Hz, tốc độ phản hồi ${m.responseTimeMs}.`,
    tags: ['monitor', m.segment, m.resolution, `${m.refreshRateHz}hz`, m.panelType.toLowerCase()],
    specifications: {
      segment: m.segment,
      screenSizeInch: m.screenSizeInch,
      resolution: m.resolution,
      refreshRateHz: m.refreshRateHz,
      responseTimeMs: m.responseTimeMs,
      panelType: m.panelType,
      brightnessNits: m.panelType.includes('OLED') ? 450 : 300,
      contrastRatio: m.panelType.includes('OLED') ? '1500000:1' : m.panelType.includes('VA') ? '3000:1' : '1000:1',
      colorGamut: m.segment === 'graphic' || m.segment === 'professional' ? '99-100% sRGB / 98% DCI-P3' : '99% sRGB',
      hdr: m.refreshRateHz >= 144 ? 'HDR10 / DisplayHDR 400' : null,
      adaptiveSync: m.freesync || m.gsync ? 'Adaptive-Sync' : null,
      gsync: Boolean(m.gsync),
      freesync: Boolean(m.freesync),
      ports: 'HDMI 2.0/2.1, DisplayPort 1.4',
      vesa: '100 x 100 mm',
      standAdjustment: 'Tilt / Height / Pivot (tùy model)',
      curved: Boolean(m.curved)
    }
  })
);
