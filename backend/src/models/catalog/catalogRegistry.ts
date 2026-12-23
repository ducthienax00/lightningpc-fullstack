import { Model } from 'mongoose';
import { createCatalogModel, IBaseCatalogItem } from './baseProductSchema';

// === 18 COLLECTIONS ĐỘC LẬP VỚI SCHEMA SPECIFICATIONS RIÊNG ===

export const CpuModel = createCatalogModel('CpuCatalog', 'cpus', {
  vendor: { type: String, enum: ['intel', 'amd'], required: true },
  socket: { type: String, required: true, index: true },
  cores: { type: Number, required: true, min: 1 },
  threads: { type: Number, required: true, min: 1 },
  baseClock: { type: String, required: true },
  boostClock: { type: String, required: true },
  l2Cache: { type: String, default: null },
  l3Cache: { type: String, required: true },
  tdp: { type: Number, required: true, min: 1 },
  processNode: { type: String, default: null },
  architecture: { type: String, required: true },
  integratedGraphics: { type: String, default: null },
  memorySupport: { type: [String], default: [] },
  supportedChipsets: { type: [String], default: [] },
  pcieVersion: { type: String, required: true },
  includedCooler: { type: String, default: null }
});

export const MainboardModel = createCatalogModel('MainboardCatalog', 'mainboards', {
  vendor: { type: String, enum: ['intel', 'amd'], required: true },
  socket: { type: String, required: true, index: true },
  chipset: { type: String, required: true, index: true },
  formFactor: { type: String, enum: ['ATX', 'mATX', 'Mini-ITX', 'E-ATX'], required: true },
  memoryType: { type: String, enum: ['DDR4', 'DDR5'], required: true, index: true },
  memorySlots: { type: Number, required: true },
  maxMemoryGb: { type: Number, required: true },
  memorySpeeds: { type: String, default: null },
  m2Slots: { type: Number, required: true },
  sataPorts: { type: Number, required: true },
  pcieVersion: { type: String, required: true },
  pcieSlots: { type: String, default: null },
  wifi: { type: String, default: null },
  bluetooth: { type: String, default: null },
  lan: { type: String, default: null },
  usbPorts: { type: String, default: null },
  vrm: { type: String, default: null },
  biosFlashback: { type: Boolean, default: false }
});

export const RamModel = createCatalogModel('RamCatalog', 'rams', {
  memoryType: { type: String, enum: ['DDR4', 'DDR5'], required: true, index: true },
  capacityGb: { type: Number, required: true, index: true },
  modules: { type: Number, required: true },
  kitCapacity: { type: String, required: true },
  speedMhz: { type: Number, required: true, index: true },
  latency: { type: String, default: null },
  voltage: { type: String, default: null },
  ecc: { type: Boolean, default: false },
  bufferedType: { type: String, enum: ['Unbuffered', 'Registered'], default: 'Unbuffered' },
  xmp: { type: Boolean, default: false },
  expo: { type: Boolean, default: false },
  rgb: { type: Boolean, default: false },
  heatsink: { type: Boolean, default: true },
  formFactor: { type: String, default: 'DIMM' }
});

export const VgaModel = createCatalogModel('VgaCatalog', 'vgas', {
  gpuVendor: { type: String, enum: ['nvidia', 'amd', 'intel'], required: true, index: true },
  segment: {
    type: String,
    enum: ['geforce_gaming', 'radeon_gaming', 'workstation', 'ai_computing'],
    default: 'geforce_gaming'
  },
  chipset: { type: String, required: true, index: true },
  architecture: { type: String, required: true },
  vramGb: { type: Number, required: true, index: true },
  memoryType: { type: String, required: true },
  memoryBus: { type: String, default: null },
  memoryBandwidth: { type: String, default: null },
  cudaCores: { type: Number, default: null },
  streamProcessors: { type: Number, default: null },
  boostClock: { type: String, default: null },
  tdp: { type: Number, required: true, min: 1 },
  recommendedPsu: { type: Number, required: true },
  powerConnector: { type: String, default: null },
  lengthMm: { type: Number, default: null },
  slotWidth: { type: Number, default: 2 },
  pcieInterface: { type: String, default: 'PCIe 4.0 x16' },
  displayPorts: { type: Number, default: 3 },
  hdmiPorts: { type: Number, default: 1 },
  rayTracing: { type: Boolean, default: true },
  aiAcceleration: { type: String, default: null },
  upscaling: { type: String, default: null }
});

export const StorageModel = createCatalogModel('StorageCatalog', 'storages', {
  interface: { type: String, required: true, index: true },
  pcieGen: { type: String, default: null },
  formFactor: { type: String, required: true },
  capacityGb: { type: Number, required: true, index: true },
  capacityLabel: { type: String, required: true },
  readSpeedMbps: { type: Number, default: null },
  writeSpeedMbps: { type: Number, default: null },
  randomIops: { type: String, default: null },
  nandType: { type: String, default: null },
  dramCache: { type: Boolean, default: false },
  hmb: { type: Boolean, default: false },
  tbw: { type: Number, default: null },
  mtbfHours: { type: Number, default: null },
  heatsink: { type: Boolean, default: false }
});

export const PsuModel = createCatalogModel('PsuCatalog', 'psus', {
  wattage: { type: Number, required: true, index: true },
  efficiencyRating: { type: String, required: true },
  cybeneticsRating: { type: String, default: null },
  atxVersion: { type: String, default: 'ATX 3.0' },
  pcie5Ready: { type: Boolean, default: false },
  powerConnector12V: { type: String, default: null },
  modularType: { type: String, enum: ['Full Modular', 'Semi Modular', 'Non-Modular'], required: true },
  fanSizeMm: { type: Number, default: 120 },
  dimensions: { type: String, default: null },
  protections: { type: [String], default: ['OCP', 'OVP', 'UVP', 'SCP', 'OPP', 'OTP'] }
});

export const CaseModel = createCatalogModel('CaseCatalog', 'cases', {
  caseType: { type: String, required: true },
  supportedMotherboards: { type: [String], required: true },
  maxGpuLengthMm: { type: Number, required: true },
  maxCoolerHeightMm: { type: Number, required: true },
  radiatorSupport: { type: [String], default: [] },
  fanSupport: { type: String, default: null },
  includedFans: { type: Number, default: 0 },
  driveBays: { type: String, default: null },
  frontIo: { type: String, default: null },
  usbTypeC: { type: Boolean, default: false },
  sidePanel: { type: String, default: 'Kính cường lực' },
  dimensions: { type: String, default: null },
  weightKg: { type: Number, default: null }
});

export const CoolerModel = createCatalogModel('CoolerCatalog', 'coolers', {
  coolerType: { type: String, enum: ['air_single', 'air_dual', 'air_low_profile', 'aio_liquid'], required: true },
  socketSupport: { type: [String], required: true },
  tdpRating: { type: Number, default: null },
  heightMm: { type: Number, default: null },
  radiatorSizeMm: { type: Number, default: null },
  fanSizeMm: { type: Number, default: 120 },
  fanSpeedRpm: { type: String, default: null },
  noiseLevelDba: { type: String, default: null },
  dimensions: { type: String, default: null },
  rgb: { type: Boolean, default: false }
});

export const PcModel = createCatalogModel('PcCatalog', 'pcs', {
  segment: {
    type: String,
    enum: ['office', 'study_dev', 'gaming_budget', 'gaming_mid', 'gaming_high', 'workstation', 'ai'],
    required: true,
    index: true
  },
  cpu: { type: String, required: true },
  mainboard: { type: String, default: null },
  ram: { type: String, required: true },
  vga: { type: String, required: true },
  storage: { type: String, required: true },
  psu: { type: String, default: null },
  case: { type: String, default: null },
  cooler: { type: String, default: null },
  operatingSystem: { type: String, default: 'Windows 11 Home' },
  totalWattage: { type: Number, default: null },
  estimatedPowerConsumption: { type: Number, default: null },
  componentRefs: { type: Object, default: {} }
});

export const LaptopModel = createCatalogModel('LaptopCatalog', 'laptops', {
  segment: {
    type: String,
    enum: ['office', 'student', 'gaming', 'creator', 'workstation'],
    required: true,
    index: true
  },
  cpu: { type: String, required: true },
  gpu: { type: String, required: true },
  ram: { type: String, required: true },
  storage: { type: String, required: true },
  displaySize: { type: String, required: true },
  resolution: { type: String, required: true },
  refreshRateHz: { type: Number, default: 60 },
  panelType: { type: String, default: 'IPS' },
  colorGamut: { type: String, default: null },
  batteryCapacity: { type: String, default: null },
  weightKg: { type: Number, default: null },
  dimensions: { type: String, default: null },
  ports: { type: String, default: null },
  wireless: { type: String, default: null },
  os: { type: String, default: 'Windows 11 Home' }
});

export const MonitorModel = createCatalogModel('MonitorCatalog', 'monitors', {
  segment: { type: String, enum: ['office', 'gaming', 'esports', 'graphic', 'professional', 'ultrawide'], required: true },
  screenSizeInch: { type: Number, required: true, index: true },
  resolution: { type: String, required: true, index: true },
  refreshRateHz: { type: Number, required: true, index: true },
  responseTimeMs: { type: String, default: null },
  panelType: { type: String, required: true, index: true },
  brightnessNits: { type: Number, default: null },
  contrastRatio: { type: String, default: null },
  colorGamut: { type: String, default: null },
  hdr: { type: String, default: null },
  adaptiveSync: { type: String, default: null },
  gsync: { type: Boolean, default: false },
  freesync: { type: Boolean, default: false },
  ports: { type: String, default: null },
  vesa: { type: String, default: null },
  standAdjustment: { type: String, default: null },
  curved: { type: Boolean, default: false }
});

export const MouseModel = createCatalogModel('MouseCatalog', 'mice', {
  sensor: { type: String, default: null },
  maxDpi: { type: Number, required: true, index: true },
  pollingRateHz: { type: Number, default: 1000 },
  connection: { type: String, required: true },
  wireless: { type: Boolean, required: true, index: true },
  weightGrams: { type: Number, default: null },
  buttons: { type: Number, default: 6 },
  switchType: { type: String, default: null },
  batteryLife: { type: String, default: null },
  shape: { type: String, default: null },
  rgb: { type: Boolean, default: false },
  dimensions: { type: String, default: null }
});

export const KeyboardModel = createCatalogModel('KeyboardCatalog', 'keyboards', {
  keyboardType: { type: String, enum: ['mechanical', 'membrane', 'optical', 'magnetic', 'low_profile'], required: true },
  layout: { type: String, required: true, index: true },
  switchType: { type: String, required: true },
  switchBrand: { type: String, default: null },
  connection: { type: String, required: true, index: true },
  hotSwappable: { type: Boolean, default: false },
  keycapMaterial: { type: String, default: null },
  rgb: { type: Boolean, default: false },
  pollingRateHz: { type: Number, default: 1000 },
  batteryLife: { type: String, default: null },
  languageLayout: { type: String, default: 'US ANSI' },
  dimensions: { type: String, default: null }
});

export const HeadsetModel = createCatalogModel('HeadsetCatalog', 'headsets', {
  headsetType: { type: String, enum: ['gaming_wired', 'gaming_wireless', 'bluetooth', 'multimedia', 'professional'], required: true },
  driverSizeMm: { type: Number, default: null },
  frequencyResponse: { type: String, default: null },
  impedanceOhm: { type: Number, default: null },
  sensitivityDb: { type: String, default: null },
  microphone: { type: String, default: null },
  connection: { type: String, required: true },
  surroundTechnology: { type: String, default: null },
  anc: { type: Boolean, default: false },
  batteryLife: { type: String, default: null },
  weightGrams: { type: Number, default: null },
  compatibility: { type: [String], default: ['PC'] }
});

export const ControllerModel = createCatalogModel('ControllerCatalog', 'controllers', {
  connection: { type: String, required: true },
  compatibility: { type: [String], required: true },
  buttons: { type: Number, default: 14 },
  hallEffect: { type: Boolean, default: false },
  vibration: { type: Boolean, default: true },
  triggerType: { type: String, default: null },
  batteryLife: { type: String, default: null },
  weightGrams: { type: Number, default: null }
});

export const ChairModel = createCatalogModel('ChairCatalog', 'chairs', {
  chairType: { type: String, enum: ['gaming', 'ergonomic'], required: true },
  material: { type: String, required: true },
  maxWeightKg: { type: Number, default: 120 },
  heightAdjustment: { type: Boolean, default: true },
  recliningAngle: { type: String, default: null },
  lumbarSupport: { type: String, default: null },
  headrest: { type: String, default: null },
  armrest: { type: String, default: null },
  dimensions: { type: String, default: null }
});

export const DeskModel = createCatalogModel('DeskCatalog', 'desks', {
  deskType: { type: String, enum: ['gaming', 'ergonomic', 'standing', 'electric_standing', 'corner'], required: true },
  widthCm: { type: Number, required: true },
  depthCm: { type: Number, required: true },
  heightCm: { type: String, required: true },
  material: { type: String, required: true },
  maxLoadKg: { type: Number, default: 80 },
  heightAdjustable: { type: Boolean, default: false },
  motorCount: { type: Number, default: 0 },
  cableManagement: { type: Boolean, default: true },
  rgb: { type: Boolean, default: false }
});

export const MousepadModel = createCatalogModel('MousepadCatalog', 'mousepads', {
  padType: { type: String, enum: ['speed', 'control', 'hybrid', 'hard', 'soft', 'desk_mat'], required: true },
  widthMm: { type: Number, required: true },
  heightMm: { type: Number, required: true },
  thicknessMm: { type: Number, required: true },
  surfaceMaterial: { type: String, required: true },
  baseMaterial: { type: String, default: 'Cao su tự nhiên chống trượt' },
  stitchedEdges: { type: Boolean, default: true },
  rgb: { type: Boolean, default: false },
  waterproof: { type: Boolean, default: false }
});

export type CatalogCollectionKey =
  | 'cpus'
  | 'mainboards'
  | 'rams'
  | 'vgas'
  | 'storages'
  | 'psus'
  | 'cases'
  | 'coolers'
  | 'pcs'
  | 'laptops'
  | 'monitors'
  | 'mice'
  | 'keyboards'
  | 'headsets'
  | 'controllers'
  | 'chairs'
  | 'desks'
  | 'mousepads';

export const CATALOG_MODELS: Record<CatalogCollectionKey, Model<IBaseCatalogItem<any>>> = {
  cpus: CpuModel,
  mainboards: MainboardModel,
  rams: RamModel,
  vgas: VgaModel,
  storages: StorageModel,
  psus: PsuModel,
  cases: CaseModel,
  coolers: CoolerModel,
  pcs: PcModel,
  laptops: LaptopModel,
  monitors: MonitorModel,
  mice: MouseModel,
  keyboards: KeyboardModel,
  headsets: HeadsetModel,
  controllers: ControllerModel,
  chairs: ChairModel,
  desks: DeskModel,
  mousepads: MousepadModel
};

// 17 nhóm dùng cho PC Builder (không bao gồm `pcs` và `laptops` nguyên bộ)
export const BUILDER_CATALOG_KEYS: CatalogCollectionKey[] = [
  'cpus',
  'mainboards',
  'rams',
  'vgas',
  'storages',
  'psus',
  'cases',
  'coolers',
  'monitors',
  'mice',
  'keyboards',
  'headsets',
  'controllers',
  'chairs',
  'desks',
  'mousepads'
];

// Ánh xạ tên slot cũ & mới về đúng collection trong MongoDB
export const SLOT_TO_COLLECTIONS: Record<string, CatalogCollectionKey[]> = {
  cpu: ['cpus'],
  cpus: ['cpus'],
  mainboard: ['mainboards'],
  mainboards: ['mainboards'],
  ram: ['rams'],
  rams: ['rams'],
  vga: ['vgas'],
  vgas: ['vgas'],
  storage: ['storages'],
  storages: ['storages'],
  psu: ['psus'],
  psus: ['psus'],
  case: ['cases'],
  cases: ['cases'],
  cooler: ['coolers'],
  coolers: ['coolers'],
  monitor: ['monitors'],
  monitors: ['monitors'],
  mouse: ['mice'],
  mice: ['mice'],
  keyboard: ['keyboards'],
  keyboards: ['keyboards'],
  gear: ['mice', 'keyboards'],
  headset: ['headsets'],
  headsets: ['headsets'],
  controller: ['controllers'],
  controllers: ['controllers'],
  chair: ['chairs'],
  chairs: ['chairs'],
  desk: ['desks'],
  desks: ['desks'],
  mousepad: ['mousepads'],
  mousepads: ['mousepads'],
  accessories: ['headsets', 'controllers', 'chairs', 'desks', 'mousepads']
};
