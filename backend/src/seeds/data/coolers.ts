import { buildCatalogItem } from './helpers';

interface CoolerDef {
  sku: string;
  name: string;
  brand: string;
  series: string;
  model: string;
  price: number;
  coolerType: 'air_single' | 'air_dual' | 'air_low_profile' | 'aio_liquid';
  socketSupport: string[];
  tdpRating: number | null;
  heightMm: number | null;
  radiatorSizeMm: number | null;
  fanSizeMm: number;
  rgb: boolean;
  warrantyMonths: number;
}

const ALL_SOCKETS = ['LGA1851', 'LGA1700', 'LGA1200', 'AM5', 'AM4'];
const MODERN_SOCKETS = ['LGA1851', 'LGA1700', 'LGA1200', 'AM5', 'AM4'];

const RAW_COOLERS: CoolerDef[] = [
  // THERMALRIGHT (9 models)
  { sku: 'CLR-THR-AX120-SE', name: 'Tản nhiệt khí Thermalright Assassin X 120 Refined SE', brand: 'Thermalright', series: 'Assassin X', model: 'AX120-R-SE', price: 420000, coolerType: 'air_single', socketSupport: ALL_SOCKETS, tdpRating: 180, heightMm: 148, radiatorSizeMm: null, fanSizeMm: 120, rgb: false, warrantyMonths: 12 },
  { sku: 'CLR-THR-AX120-ARGB', name: 'Tản nhiệt khí Thermalright Assassin X 120 Refined SE ARGB', brand: 'Thermalright', series: 'Assassin X', model: 'AX120-R-SE-ARGB', price: 460000, coolerType: 'air_single', socketSupport: ALL_SOCKETS, tdpRating: 180, heightMm: 148, radiatorSizeMm: null, fanSizeMm: 120, rgb: true, warrantyMonths: 12 },
  { sku: 'CLR-THR-PA120-SE', name: 'Tản nhiệt khí Thermalright Peerless Assassin 120 SE', brand: 'Thermalright', series: 'Peerless Assassin', model: 'PA120-SE', price: 790000, coolerType: 'air_dual', socketSupport: ALL_SOCKETS, tdpRating: 265, heightMm: 155, radiatorSizeMm: null, fanSizeMm: 120, rgb: false, warrantyMonths: 12 },
  { sku: 'CLR-THR-PA120-ARGB-W', name: 'Tản nhiệt khí Thermalright Peerless Assassin 120 SE White ARGB', brand: 'Thermalright', series: 'Peerless Assassin', model: 'PA120-SE-WHITE-ARGB', price: 890000, coolerType: 'air_dual', socketSupport: ALL_SOCKETS, tdpRating: 265, heightMm: 155, radiatorSizeMm: null, fanSizeMm: 120, rgb: true, warrantyMonths: 12 },
  { sku: 'CLR-THR-PS120-SE', name: 'Tản nhiệt khí Thermalright Phantom Spirit 120 SE', brand: 'Thermalright', series: 'Phantom Spirit', model: 'PS120-SE', price: 950000, coolerType: 'air_dual', socketSupport: ALL_SOCKETS, tdpRating: 280, heightMm: 154, radiatorSizeMm: null, fanSizeMm: 120, rgb: false, warrantyMonths: 12 },
  { sku: 'CLR-THR-AXP90-X47', name: 'Tản nhiệt khí Low-Profile Thermalright AXP90-X47 Full Copper', brand: 'Thermalright', series: 'AXP90', model: 'AXP90-X47-FULL', price: 850000, coolerType: 'air_low_profile', socketSupport: ['LGA1700', 'LGA1200', 'AM5', 'AM4'], tdpRating: 135, heightMm: 47, radiatorSizeMm: null, fanSizeMm: 92, rgb: false, warrantyMonths: 12 },
  { sku: 'CLR-THR-FE240-B', name: 'Tản nhiệt nước AIO Thermalright Frozen Edge 240 Black', brand: 'Thermalright', series: 'Frozen Edge', model: 'FE240-BLACK', price: 1390000, coolerType: 'aio_liquid', socketSupport: ALL_SOCKETS, tdpRating: 260, heightMm: null, radiatorSizeMm: 240, fanSizeMm: 120, rgb: false, warrantyMonths: 36 },
  { sku: 'CLR-THR-FN360-ARGB', name: 'Tản nhiệt nước AIO Thermalright Frozen Notte 360 ARGB', brand: 'Thermalright', series: 'Frozen Notte', model: 'FN360-BLACK-ARGB', price: 1890000, coolerType: 'aio_liquid', socketSupport: ALL_SOCKETS, tdpRating: 300, heightMm: null, radiatorSizeMm: 360, fanSizeMm: 120, rgb: true, warrantyMonths: 36 },
  { sku: 'CLR-THR-FW360-LCD', name: 'Tản nhiệt nước AIO Thermalright Frozen Warframe 360 LCD White', brand: 'Thermalright', series: 'Frozen Warframe', model: 'FW360-WHITE-ARGB', price: 2490000, coolerType: 'aio_liquid', socketSupport: ALL_SOCKETS, tdpRating: 300, heightMm: null, radiatorSizeMm: 360, fanSizeMm: 120, rgb: true, warrantyMonths: 36 },

  // DEEPCOOL (9 models)
  { sku: 'CLR-DPC-AG400', name: 'Tản nhiệt khí DeepCool AG400', brand: 'DeepCool', series: 'AG400', model: 'R-AG400-BKNNMN-G-1', price: 490000, coolerType: 'air_single', socketSupport: ALL_SOCKETS, tdpRating: 220, heightMm: 150, radiatorSizeMm: null, fanSizeMm: 120, rgb: false, warrantyMonths: 12 },
  { sku: 'CLR-DPC-AK400', name: 'Tản nhiệt khí DeepCool AK400', brand: 'DeepCool', series: 'AK400', model: 'R-AK400-BKNNMN-G-1', price: 690000, coolerType: 'air_single', socketSupport: ALL_SOCKETS, tdpRating: 220, heightMm: 155, radiatorSizeMm: null, fanSizeMm: 120, rgb: false, warrantyMonths: 36 },
  { sku: 'CLR-DPC-AK400-DGT', name: 'Tản nhiệt khí DeepCool AK400 DIGITAL', brand: 'DeepCool', series: 'AK400', model: 'R-AK400-BKADMN-G', price: 990000, coolerType: 'air_single', socketSupport: ALL_SOCKETS, tdpRating: 220, heightMm: 156, radiatorSizeMm: null, fanSizeMm: 120, rgb: true, warrantyMonths: 36 },
  { sku: 'CLR-DPC-AK620', name: 'Tản nhiệt khí DeepCool AK620', brand: 'DeepCool', series: 'AK620', model: 'R-AK620-BKNNMT-G', price: 1490000, coolerType: 'air_dual', socketSupport: ALL_SOCKETS, tdpRating: 260, heightMm: 160, radiatorSizeMm: null, fanSizeMm: 120, rgb: false, warrantyMonths: 36 },
  { sku: 'CLR-DPC-AK620-DGT', name: 'Tản nhiệt khí DeepCool AK620 DIGITAL', brand: 'DeepCool', series: 'AK620', model: 'R-AK620-BKADMN-G', price: 1890000, coolerType: 'air_dual', socketSupport: ALL_SOCKETS, tdpRating: 260, heightMm: 162, radiatorSizeMm: null, fanSizeMm: 120, rgb: true, warrantyMonths: 36 },
  { sku: 'CLR-DPC-ASSASSIN4', name: 'Tản nhiệt khí DeepCool ASSASSIN IV', brand: 'DeepCool', series: 'ASSASSIN', model: 'R-ASN4-BKNNMT-G', price: 2290000, coolerType: 'air_dual', socketSupport: ALL_SOCKETS, tdpRating: 280, heightMm: 164, radiatorSizeMm: null, fanSizeMm: 140, rgb: false, warrantyMonths: 72 },
  { sku: 'CLR-DPC-LE520', name: 'Tản nhiệt nước AIO DeepCool LE520 240mm ARGB', brand: 'DeepCool', series: 'LE520', model: 'R-LE520-BKAMMN-G-1', price: 1590000, coolerType: 'aio_liquid', socketSupport: ALL_SOCKETS, tdpRating: 250, heightMm: null, radiatorSizeMm: 240, fanSizeMm: 120, rgb: true, warrantyMonths: 36 },
  { sku: 'CLR-DPC-LS720', name: 'Tản nhiệt nước AIO DeepCool LS720 360mm ARGB', brand: 'DeepCool', series: 'LS720', model: 'R-LS720-BKAMNT-G-1', price: 2690000, coolerType: 'aio_liquid', socketSupport: ALL_SOCKETS, tdpRating: 300, heightMm: null, radiatorSizeMm: 360, fanSizeMm: 120, rgb: true, warrantyMonths: 60 },
  { sku: 'CLR-DPC-LT720', name: 'Tản nhiệt nước AIO DeepCool LT720 360mm', brand: 'DeepCool', series: 'LT720', model: 'R-LT720-BKAMNF-G-1', price: 2890000, coolerType: 'aio_liquid', socketSupport: ALL_SOCKETS, tdpRating: 300, heightMm: null, radiatorSizeMm: 360, fanSizeMm: 120, rgb: true, warrantyMonths: 60 },

  // ARCTIC (7 models)
  { sku: 'CLR-ARC-FR36', name: 'Tản nhiệt khí Arctic Freezer 36 Black', brand: 'Arctic', series: 'Freezer 36', model: 'ACFRE00123A', price: 890000, coolerType: 'air_single', socketSupport: ['LGA1851', 'LGA1700', 'AM5', 'AM4'], tdpRating: 220, heightMm: 159, radiatorSizeMm: null, fanSizeMm: 120, rgb: false, warrantyMonths: 72 },
  { sku: 'CLR-ARC-LF3-240', name: 'Tản nhiệt nước AIO Arctic Liquid Freezer III 240 Black', brand: 'Arctic', series: 'Liquid Freezer III', model: 'ACFRE00134A', price: 2290000, coolerType: 'aio_liquid', socketSupport: ['LGA1851', 'LGA1700', 'AM5', 'AM4'], tdpRating: 280, heightMm: null, radiatorSizeMm: 240, fanSizeMm: 120, rgb: false, warrantyMonths: 72 },
  { sku: 'CLR-ARC-LF3-280', name: 'Tản nhiệt nước AIO Arctic Liquid Freezer III 280 Black', brand: 'Arctic', series: 'Liquid Freezer III', model: 'ACFRE00135A', price: 2590000, coolerType: 'aio_liquid', socketSupport: ['LGA1851', 'LGA1700', 'AM5', 'AM4'], tdpRating: 300, heightMm: null, radiatorSizeMm: 280, fanSizeMm: 140, rgb: false, warrantyMonths: 72 },
  { sku: 'CLR-ARC-LF3-360', name: 'Tản nhiệt nước AIO Arctic Liquid Freezer III 360 Black', brand: 'Arctic', series: 'Liquid Freezer III', model: 'ACFRE00136A', price: 2890000, coolerType: 'aio_liquid', socketSupport: ['LGA1851', 'LGA1700', 'AM5', 'AM4'], tdpRating: 350, heightMm: null, radiatorSizeMm: 360, fanSizeMm: 120, rgb: false, warrantyMonths: 72 },
  { sku: 'CLR-ARC-LF3-360-ARGB', name: 'Tản nhiệt nước AIO Arctic Liquid Freezer III 360 A-RGB White', brand: 'Arctic', series: 'Liquid Freezer III', model: 'ACFRE00152A', price: 3290000, coolerType: 'aio_liquid', socketSupport: ['LGA1851', 'LGA1700', 'AM5', 'AM4'], tdpRating: 350, heightMm: null, radiatorSizeMm: 360, fanSizeMm: 120, rgb: true, warrantyMonths: 72 },
  { sku: 'CLR-ARC-LF3-420', name: 'Tản nhiệt nước AIO Arctic Liquid Freezer III 420 Black', brand: 'Arctic', series: 'Liquid Freezer III', model: 'ACFRE00137A', price: 3390000, coolerType: 'aio_liquid', socketSupport: ['LGA1851', 'LGA1700', 'AM5', 'AM4'], tdpRating: 400, heightMm: null, radiatorSizeMm: 420, fanSizeMm: 140, rgb: false, warrantyMonths: 72 },
  { sku: 'CLR-ARC-LF3-420-ARGB', name: 'Tản nhiệt nước AIO Arctic Liquid Freezer III 420 A-RGB Black', brand: 'Arctic', series: 'Liquid Freezer III', model: 'ACFRE00145A', price: 3690000, coolerType: 'aio_liquid', socketSupport: ['LGA1851', 'LGA1700', 'AM5', 'AM4'], tdpRating: 400, heightMm: null, radiatorSizeMm: 420, fanSizeMm: 140, rgb: true, warrantyMonths: 72 },

  // NOCTUA (7 models)
  { sku: 'CLR-NOC-NH-L9I', name: 'Tản nhiệt khí Low-Profile Noctua NH-L9i-17xx chromax.black', brand: 'Noctua', series: 'NH-L9', model: 'NH-L9I-17XX-CH-BK', price: 1490000, coolerType: 'air_low_profile', socketSupport: ['LGA1851', 'LGA1700'], tdpRating: 95, heightMm: 37, radiatorSizeMm: null, fanSizeMm: 92, rgb: false, warrantyMonths: 72 },
  { sku: 'CLR-NOC-NH-L9A', name: 'Tản nhiệt khí Low-Profile Noctua NH-L9a-AM5 chromax.black', brand: 'Noctua', series: 'NH-L9', model: 'NH-L9A-AM5-CH-BK', price: 1490000, coolerType: 'air_low_profile', socketSupport: ['AM5'], tdpRating: 95, heightMm: 37, radiatorSizeMm: null, fanSizeMm: 92, rgb: false, warrantyMonths: 72 },
  { sku: 'CLR-NOC-NH-U12S', name: 'Tản nhiệt khí Noctua NH-U12S chromax.black', brand: 'Noctua', series: 'NH-U12S', model: 'NH-U12S-CH-BK', price: 2190000, coolerType: 'air_single', socketSupport: ALL_SOCKETS, tdpRating: 165, heightMm: 158, radiatorSizeMm: null, fanSizeMm: 120, rgb: false, warrantyMonths: 72 },
  { sku: 'CLR-NOC-NH-U12A', name: 'Tản nhiệt khí Noctua NH-U12A chromax.black', brand: 'Noctua', series: 'NH-U12A', model: 'NH-U12A-CH-BK', price: 3290000, coolerType: 'air_single', socketSupport: ALL_SOCKETS, tdpRating: 220, heightMm: 158, radiatorSizeMm: null, fanSizeMm: 120, rgb: false, warrantyMonths: 72 },
  { sku: 'CLR-NOC-NH-D15', name: 'Tản nhiệt khí Noctua NH-D15 chromax.black', brand: 'Noctua', series: 'NH-D15', model: 'NH-D15-CH-BK', price: 2990000, coolerType: 'air_dual', socketSupport: ALL_SOCKETS, tdpRating: 250, heightMm: 165, radiatorSizeMm: null, fanSizeMm: 140, rgb: false, warrantyMonths: 72 },
  { sku: 'CLR-NOC-NH-D15S', name: 'Tản nhiệt khí Noctua NH-D15S chromax.black', brand: 'Noctua', series: 'NH-D15S', model: 'NH-D15S-CH-BK', price: 2690000, coolerType: 'air_dual', socketSupport: ALL_SOCKETS, tdpRating: 220, heightMm: 160, radiatorSizeMm: null, fanSizeMm: 140, rgb: false, warrantyMonths: 72 },
  { sku: 'CLR-NOC-NH-D15-G2', name: 'Tản nhiệt khí Noctua NH-D15 G2', brand: 'Noctua', series: 'NH-D15 G2', model: 'NH-D15-G2', price: 3890000, coolerType: 'air_dual', socketSupport: ALL_SOCKETS, tdpRating: 280, heightMm: 168, radiatorSizeMm: null, fanSizeMm: 140, rgb: false, warrantyMonths: 72 },

  // COOLER MASTER, CORSAIR, NZXT, LIAN LI, ID-COOLING (33 models)
  { sku: 'CLR-CLM-H212-HALO', name: 'Tản nhiệt khí Cooler Master Hyper 212 Halo Black', brand: 'Cooler Master', series: 'Hyper 212', model: 'RR-S4KK-20PA-R1', price: 890000, coolerType: 'air_single', socketSupport: ALL_SOCKETS, tdpRating: 180, heightMm: 154, radiatorSizeMm: null, fanSizeMm: 120, rgb: true, warrantyMonths: 24 },
  { sku: 'CLR-CLM-H620S', name: 'Tản nhiệt khí Cooler Master Hyper 620S ARGB', brand: 'Cooler Master', series: 'Hyper 620S', model: 'RR-D6NA-17PA-R1', price: 1190000, coolerType: 'air_dual', socketSupport: ALL_SOCKETS, tdpRating: 260, heightMm: 155, radiatorSizeMm: null, fanSizeMm: 120, rgb: true, warrantyMonths: 24 },
  { sku: 'CLR-CLM-ML120L', name: 'Tản nhiệt nước AIO Cooler Master MasterLiquid 120L Core ARGB', brand: 'Cooler Master', series: 'MasterLiquid', model: 'MLW-D12M-A18PZ-R1', price: 1190000, coolerType: 'aio_liquid', socketSupport: ALL_SOCKETS, tdpRating: 180, heightMm: null, radiatorSizeMm: 120, fanSizeMm: 120, rgb: true, warrantyMonths: 24 },
  { sku: 'CLR-CLM-ML240L', name: 'Tản nhiệt nước AIO Cooler Master MasterLiquid 240L Core ARGB', brand: 'Cooler Master', series: 'MasterLiquid', model: 'MLW-D24M-A18PZ-R1', price: 1690000, coolerType: 'aio_liquid', socketSupport: ALL_SOCKETS, tdpRating: 250, heightMm: null, radiatorSizeMm: 240, fanSizeMm: 120, rgb: true, warrantyMonths: 24 },
  { sku: 'CLR-CLM-ML360L', name: 'Tản nhiệt nước AIO Cooler Master MasterLiquid 360L Core ARGB', brand: 'Cooler Master', series: 'MasterLiquid', model: 'MLW-D36M-A18PZ-R1', price: 2190000, coolerType: 'aio_liquid', socketSupport: ALL_SOCKETS, tdpRating: 300, heightMm: null, radiatorSizeMm: 360, fanSizeMm: 120, rgb: true, warrantyMonths: 24 },
  { sku: 'CLR-CLM-ATMOS360', name: 'Tản nhiệt nước AIO Cooler Master MasterLiquid 360 Atmos', brand: 'Cooler Master', series: 'Atmos', model: 'MLX-D36M-A25PZ-R1', price: 3790000, coolerType: 'aio_liquid', socketSupport: ALL_SOCKETS, tdpRating: 320, heightMm: null, radiatorSizeMm: 360, fanSizeMm: 120, rgb: true, warrantyMonths: 60 },
  { sku: 'CLR-CRS-H100I-ELITE', name: 'Tản nhiệt nước AIO Corsair iCUE H100i ELITE CAPELLIX XT 240mm', brand: 'Corsair', series: 'H100i', model: 'CW-9060068-WW', price: 3690000, coolerType: 'aio_liquid', socketSupport: ALL_SOCKETS, tdpRating: 250, heightMm: null, radiatorSizeMm: 240, fanSizeMm: 120, rgb: true, warrantyMonths: 60 },
  { sku: 'CLR-CRS-H115I-ELITE', name: 'Tản nhiệt nước AIO Corsair iCUE H115i ELITE CAPELLIX XT 280mm', brand: 'Corsair', series: 'H115i', model: 'CW-9060069-WW', price: 4190000, coolerType: 'aio_liquid', socketSupport: ALL_SOCKETS, tdpRating: 280, heightMm: null, radiatorSizeMm: 280, fanSizeMm: 140, rgb: true, warrantyMonths: 60 },
  { sku: 'CLR-CRS-H150I-ELITE', name: 'Tản nhiệt nước AIO Corsair iCUE H150i ELITE CAPELLIX XT 360mm', brand: 'Corsair', series: 'H150i', model: 'CW-9060070-WW', price: 4790000, coolerType: 'aio_liquid', socketSupport: ALL_SOCKETS, tdpRating: 320, heightMm: null, radiatorSizeMm: 360, fanSizeMm: 120, rgb: true, warrantyMonths: 60 },
  { sku: 'CLR-CRS-H150I-LCD', name: 'Tản nhiệt nước AIO Corsair iCUE H150i ELITE LCD XT 360mm White', brand: 'Corsair', series: 'H150i LCD', model: 'CW-9060077-WW', price: 6690000, coolerType: 'aio_liquid', socketSupport: ALL_SOCKETS, tdpRating: 320, heightMm: null, radiatorSizeMm: 360, fanSizeMm: 120, rgb: true, warrantyMonths: 60 },
  { sku: 'CLR-CRS-NAUTILUS-240', name: 'Tản nhiệt nước AIO Corsair NAUTILUS 240 RS ARGB', brand: 'Corsair', series: 'NAUTILUS', model: 'CW-9060092-WW', price: 2490000, coolerType: 'aio_liquid', socketSupport: MODERN_SOCKETS, tdpRating: 250, heightMm: null, radiatorSizeMm: 240, fanSizeMm: 120, rgb: true, warrantyMonths: 60 },
  { sku: 'CLR-CRS-NAUTILUS-360', name: 'Tản nhiệt nước AIO Corsair NAUTILUS 360 RS ARGB', brand: 'Corsair', series: 'NAUTILUS', model: 'CW-9060093-WW', price: 2990000, coolerType: 'aio_liquid', socketSupport: MODERN_SOCKETS, tdpRating: 320, heightMm: null, radiatorSizeMm: 360, fanSizeMm: 120, rgb: true, warrantyMonths: 60 },
  { sku: 'CLR-CRS-TITAN-360', name: 'Tản nhiệt nước AIO Corsair iCUE LINK TITAN 360 RX RGB', brand: 'Corsair', series: 'TITAN', model: 'CW-9061018-WW', price: 4990000, coolerType: 'aio_liquid', socketSupport: MODERN_SOCKETS, tdpRating: 350, heightMm: null, radiatorSizeMm: 360, fanSizeMm: 120, rgb: true, warrantyMonths: 72 },
  { sku: 'CLR-NZXT-KRK240', name: 'Tản nhiệt nước AIO NZXT Kraken 240 LCD Black', brand: 'NZXT', series: 'Kraken', model: 'RL-KN240-B1', price: 3490000, coolerType: 'aio_liquid', socketSupport: ALL_SOCKETS, tdpRating: 250, heightMm: null, radiatorSizeMm: 240, fanSizeMm: 120, rgb: false, warrantyMonths: 72 },
  { sku: 'CLR-NZXT-KRK240-RGB', name: 'Tản nhiệt nước AIO NZXT Kraken 240 RGB White', brand: 'NZXT', series: 'Kraken', model: 'RL-KR240-W1', price: 4290000, coolerType: 'aio_liquid', socketSupport: ALL_SOCKETS, tdpRating: 250, heightMm: null, radiatorSizeMm: 240, fanSizeMm: 120, rgb: true, warrantyMonths: 72 },
  { sku: 'CLR-NZXT-KRK280', name: 'Tản nhiệt nước AIO NZXT Kraken 280 Black', brand: 'NZXT', series: 'Kraken', model: 'RL-KN280-B1', price: 3990000, coolerType: 'aio_liquid', socketSupport: ALL_SOCKETS, tdpRating: 280, heightMm: null, radiatorSizeMm: 280, fanSizeMm: 140, rgb: false, warrantyMonths: 72 },
  { sku: 'CLR-NZXT-KRK360-RGB', name: 'Tản nhiệt nước AIO NZXT Kraken 360 RGB Black', brand: 'NZXT', series: 'Kraken', model: 'RL-KR360-B1', price: 5290000, coolerType: 'aio_liquid', socketSupport: ALL_SOCKETS, tdpRating: 320, heightMm: null, radiatorSizeMm: 360, fanSizeMm: 120, rgb: true, warrantyMonths: 72 },
  { sku: 'CLR-NZXT-KRK-ELT360', name: 'Tản nhiệt nước AIO NZXT Kraken Elite 360 RGB (2024) White', brand: 'NZXT', series: 'Kraken Elite', model: 'RL-KR36E-W2', price: 7990000, coolerType: 'aio_liquid', socketSupport: ALL_SOCKETS, tdpRating: 340, heightMm: null, radiatorSizeMm: 360, fanSizeMm: 120, rgb: true, warrantyMonths: 72 },
  { sku: 'CLR-NZXT-T120', name: 'Tản nhiệt khí NZXT T120 RGB Black', brand: 'NZXT', series: 'T120', model: 'RC-TR120-B1', price: 1190000, coolerType: 'air_single', socketSupport: ALL_SOCKETS, tdpRating: 180, heightMm: 159, radiatorSizeMm: null, fanSizeMm: 120, rgb: true, warrantyMonths: 24 },
  { sku: 'CLR-LNL-GA2-TRIN240', name: 'Tản nhiệt nước AIO Lian Li Galahad II Trinity 240 Black', brand: 'Lian Li', series: 'Galahad II', model: 'GA2T24B', price: 2990000, coolerType: 'aio_liquid', socketSupport: ALL_SOCKETS, tdpRating: 260, heightMm: null, radiatorSizeMm: 240, fanSizeMm: 120, rgb: true, warrantyMonths: 60 },
  { sku: 'CLR-LNL-GA2-TRIN360', name: 'Tản nhiệt nước AIO Lian Li Galahad II Trinity 360 White', brand: 'Lian Li', series: 'Galahad II', model: 'GA2T36W', price: 3890000, coolerType: 'aio_liquid', socketSupport: ALL_SOCKETS, tdpRating: 320, heightMm: null, radiatorSizeMm: 360, fanSizeMm: 120, rgb: true, warrantyMonths: 60 },
  { sku: 'CLR-LNL-GA2-PERF360', name: 'Tản nhiệt nước AIO Lian Li Galahad II Trinity Performance 360', brand: 'Lian Li', series: 'Galahad II', model: 'GA2P36B', price: 4290000, coolerType: 'aio_liquid', socketSupport: ALL_SOCKETS, tdpRating: 360, heightMm: null, radiatorSizeMm: 360, fanSizeMm: 120, rgb: true, warrantyMonths: 60 },
  { sku: 'CLR-LNL-GA2-LCD360', name: 'Tản nhiệt nước AIO Lian Li Galahad II LCD SL-INF 360 Black', brand: 'Lian Li', series: 'Galahad II LCD', model: 'GA2ALCD36INB', price: 6690000, coolerType: 'aio_liquid', socketSupport: ALL_SOCKETS, tdpRating: 340, heightMm: null, radiatorSizeMm: 360, fanSizeMm: 120, rgb: true, warrantyMonths: 60 },
  { sku: 'CLR-LNL-HYDRO360', name: 'Tản nhiệt nước AIO Lian Li HydroShift LCD 360S Black', brand: 'Lian Li', series: 'HydroShift', model: 'HSLCD36SB', price: 5490000, coolerType: 'aio_liquid', socketSupport: MODERN_SOCKETS, tdpRating: 340, heightMm: null, radiatorSizeMm: 360, fanSizeMm: 120, rgb: false, warrantyMonths: 72 },
  { sku: 'CLR-IDC-SE214XT', name: 'Tản nhiệt khí ID-COOLING SE-214-XT ARGB', brand: 'ID-COOLING', series: 'SE-214', model: 'SE-214-XT-ARGB', price: 390000, coolerType: 'air_single', socketSupport: ALL_SOCKETS, tdpRating: 180, heightMm: 150, radiatorSizeMm: null, fanSizeMm: 120, rgb: true, warrantyMonths: 24 },
  { sku: 'CLR-IDC-SE224XTS', name: 'Tản nhiệt khí ID-COOLING SE-224-XTS Black', brand: 'ID-COOLING', series: 'SE-224', model: 'SE-224-XTS-BLACK', price: 590000, coolerType: 'air_single', socketSupport: ALL_SOCKETS, tdpRating: 220, heightMm: 151, radiatorSizeMm: null, fanSizeMm: 120, rgb: false, warrantyMonths: 24 },
  { sku: 'CLR-IDC-FROZN-A620', name: 'Tản nhiệt khí ID-COOLING FROZN A620 PRO SE', brand: 'ID-COOLING', series: 'FROZN', model: 'FROZN-A620-PRO-SE', price: 890000, coolerType: 'air_dual', socketSupport: ALL_SOCKETS, tdpRating: 260, heightMm: 157, radiatorSizeMm: null, fanSizeMm: 120, rgb: false, warrantyMonths: 36 },
  { sku: 'CLR-IDC-IS55', name: 'Tản nhiệt khí Low-Profile ID-COOLING IS-55 Black', brand: 'ID-COOLING', series: 'IS-55', model: 'IS-55-BLACK', price: 750000, coolerType: 'air_low_profile', socketSupport: ['LGA1700', 'LGA1200', 'AM5', 'AM4'], tdpRating: 125, heightMm: 55, radiatorSizeMm: null, fanSizeMm: 120, rgb: false, warrantyMonths: 24 },
  { sku: 'CLR-IDC-FROST120', name: 'Tản nhiệt nước AIO ID-COOLING FROSTFLOW X 120', brand: 'ID-COOLING', series: 'FROSTFLOW', model: 'FROSTFLOW-X-120', price: 990000, coolerType: 'aio_liquid', socketSupport: ALL_SOCKETS, tdpRating: 180, heightMm: null, radiatorSizeMm: 120, fanSizeMm: 120, rgb: false, warrantyMonths: 24 },
  { sku: 'CLR-IDC-FROST240', name: 'Tản nhiệt nước AIO ID-COOLING FROSTFLOW X 240 LITE', brand: 'ID-COOLING', series: 'FROSTFLOW', model: 'FROSTFLOW-X-240-LITE', price: 1190000, coolerType: 'aio_liquid', socketSupport: ALL_SOCKETS, tdpRating: 250, heightMm: null, radiatorSizeMm: 240, fanSizeMm: 120, rgb: false, warrantyMonths: 24 },
  { sku: 'CLR-IDC-ZOOM240', name: 'Tản nhiệt nước AIO ID-COOLING ZOOMFLOW 240 XT ARGB', brand: 'ID-COOLING', series: 'ZOOMFLOW', model: 'ZOOMFLOW-240-XT', price: 1590000, coolerType: 'aio_liquid', socketSupport: ALL_SOCKETS, tdpRating: 250, heightMm: null, radiatorSizeMm: 240, fanSizeMm: 120, rgb: true, warrantyMonths: 36 },
  { sku: 'CLR-IDC-FX360', name: 'Tản nhiệt nước AIO ID-COOLING FX360 PRO', brand: 'ID-COOLING', series: 'FX360', model: 'FX360-PRO', price: 1690000, coolerType: 'aio_liquid', socketSupport: ALL_SOCKETS, tdpRating: 350, heightMm: null, radiatorSizeMm: 360, fanSizeMm: 120, rgb: false, warrantyMonths: 36 },
  { sku: 'CLR-IDC-SL360', name: 'Tản nhiệt nước AIO ID-COOLING SL360 LCD White', brand: 'ID-COOLING', series: 'SPACE LCD', model: 'SL360-WHITE', price: 3290000, coolerType: 'aio_liquid', socketSupport: ALL_SOCKETS, tdpRating: 350, heightMm: null, radiatorSizeMm: 360, fanSizeMm: 120, rgb: true, warrantyMonths: 36 }
];

export const coolersSeed = RAW_COOLERS.map((c) =>
  buildCatalogItem({
    sku: c.sku,
    name: c.name,
    brand: c.brand,
    category: 'Cooler',
    model: c.model,
    series: c.series,
    price: c.price,
    warrantyMonths: c.warrantyMonths,
    description: `${c.name}, hỗ trợ socket ${c.socketSupport.join('/')}${c.heightMm ? `, chiều cao ${c.heightMm}mm` : ''}${c.radiatorSizeMm ? `, radiator ${c.radiatorSizeMm}mm` : ''}.`,
    tags: ['cooler', c.coolerType, ...c.socketSupport.map((s) => s.toLowerCase()), c.rgb ? 'rgb' : 'non-rgb'],
    specifications: {
      coolerType: c.coolerType,
      socketSupport: c.socketSupport,
      tdpRating: c.tdpRating,
      heightMm: c.heightMm,
      radiatorSizeMm: c.radiatorSizeMm,
      fanSizeMm: c.fanSizeMm,
      fanSpeedRpm: '500 - 2000 RPM',
      noiseLevelDba: '18 - 32 dBA',
      dimensions: null,
      rgb: c.rgb
    }
  })
);
