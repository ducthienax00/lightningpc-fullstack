import { IComponentSpecs } from '../models/Component';

interface RawComponentItem {
  id: string;
  name: string;
  price: number;
  brand: string;
  image: string;
  specs?: IComponentSpecs;
  description?: string;
}

const extractCpuSpecs = (name: string, brand: string): IComponentSpecs => {
  const text = `${name} ${brand}`.toUpperCase();
  const specs: IComponentSpecs = {};

  if (text.includes('LGA1851') || text.includes('CORE ULTRA')) {
    specs.vendor = 'intel';
    specs.socket = 'LGA1851';
    specs.ramType = 'DDR5';
  } else if (text.includes('LGA1700') || /I[3579]-1[234]\d{2}/.test(text)) {
    specs.vendor = 'intel';
    specs.socket = 'LGA1700';
  } else if (text.includes('AM5') || /RYZEN\s+[579]\s+[789]\d{3}/.test(text)) {
    specs.vendor = 'amd';
    specs.socket = 'AM5';
    specs.ramType = 'DDR5';
  } else if (text.includes('AM4') || /RYZEN\s+[3579]\s+[345]\d{3}/.test(text)) {
    specs.vendor = 'amd';
    specs.socket = 'AM4';
    specs.ramType = 'DDR4';
  } else if (text.includes('INTEL') || text.includes('CORE')) {
    specs.vendor = 'intel';
  } else if (text.includes('AMD') || text.includes('RYZEN')) {
    specs.vendor = 'amd';
  }

  if (/I9|ULTRA\s*9|RYZEN\s*9/.test(text)) specs.tdp = 210;
  else if (/I7|ULTRA\s*7|RYZEN\s*7/.test(text)) specs.tdp = 145;
  else if (/I5|ULTRA\s*5|RYZEN\s*5/.test(text)) specs.tdp = 105;
  else specs.tdp = 65;

  return specs;
};

const extractMainboardSpecs = (name: string): IComponentSpecs => {
  const text = name.toUpperCase();
  const specs: IComponentSpecs = {};

  if (text.includes('DDR5') || /\bD5\b/.test(text)) specs.ramType = 'DDR5';
  else if (text.includes('DDR4') || /\bD4\b/.test(text)) specs.ramType = 'DDR4';

  if (text.includes('LGA1851') || text.includes('Z890') || text.includes('B860')) {
    specs.vendor = 'intel';
    specs.socket = 'LGA1851';
    specs.ramType = specs.ramType || 'DDR5';
  } else if (/LGA1700|Z790|B760|H610|Z690|B660/.test(text)) {
    specs.vendor = 'intel';
    specs.socket = 'LGA1700';
  } else if (/AM5|X870|B850|X670|B650|A620/.test(text)) {
    specs.vendor = 'amd';
    specs.socket = 'AM5';
    specs.ramType = specs.ramType || 'DDR5';
  } else if (/AM4|B550|X570|B450|A520/.test(text)) {
    specs.vendor = 'amd';
    specs.socket = 'AM4';
    specs.ramType = specs.ramType || 'DDR4';
  }

  if (/\bITX\b|MINI-ITX/.test(text)) specs.formFactor = 'ITX';
  else if (/[HBZX]\d{3}M\b|MATX|M-ATX/.test(text)) specs.formFactor = 'mATX';
  else specs.formFactor = 'ATX';

  return specs;
};

const extractRamSpecs = (name: string): IComponentSpecs => {
  const text = name.toUpperCase();
  const specs: IComponentSpecs = {};

  if (text.includes('DDR5')) specs.ramType = 'DDR5';
  else if (text.includes('DDR4')) specs.ramType = 'DDR4';

  const capMatch = text.match(/(\d+)\s*GB/);
  if (capMatch) specs.capacity = `${capMatch[1]}GB`;

  return specs;
};

const extractVgaSpecs = (name: string): IComponentSpecs => {
  const text = name.toUpperCase();
  const specs: IComponentSpecs = {};

  if (/RTX|GTX|GEFORCE/.test(text)) specs.vendor = 'nvidia';
  else if (/RX\s*\d|RADEON/.test(text)) specs.vendor = 'amd';
  else if (/ARC\s*A/.test(text)) specs.vendor = 'intel';

  if (/4090|5090/.test(text)) specs.tdp = 450;
  else if (/4080|5080|7900\s*XTX/.test(text)) specs.tdp = 320;
  else if (/4070\s*TI|7900\s*XT|7800\s*XT/.test(text)) specs.tdp = 275;
  else if (/4070|7700\s*XT|3080/.test(text)) specs.tdp = 220;
  else if (/4060\s*TI|6700|7600/.test(text)) specs.tdp = 165;
  else if (/4060|3060|6600|A750|A770/.test(text)) specs.tdp = 130;
  else specs.tdp = 100;

  const vramMatch = text.match(/(\d+)\s*GB?\b/);
  if (vramMatch) specs.vram = `${vramMatch[1]}GB`;

  return specs;
};

const extractPsuSpecs = (name: string): IComponentSpecs => {
  const specs: IComponentSpecs = {};
  const wattMatch = name.match(/(\d{3,4})\s*W/i);
  if (wattMatch) specs.wattage = Number(wattMatch[1]);
  return specs;
};

const extractStorageSpecs = (name: string): IComponentSpecs => {
  const specs: IComponentSpecs = {};
  const capMatch = name.toUpperCase().match(/(\d+\s*(?:TB|GB))/);
  if (capMatch) specs.capacity = capMatch[1].replace(/\s+/g, '');
  return specs;
};

const extractCaseSpecs = (name: string): IComponentSpecs => {
  const text = name.toUpperCase();
  const specs: IComponentSpecs = {};
  if (/\bITX\b/.test(text)) specs.formFactor = 'ITX';
  else if (/MATX|M-ATX/.test(text)) specs.formFactor = 'mATX';
  else specs.formFactor = 'ATX';
  return specs;
};

const buildDescription = (type: string, item: RawComponentItem, specs: IComponentSpecs): string => {
  const details: string[] = [`Linh kiện nhóm ${type.toUpperCase()} chính hãng ${item.brand}`];
  if (specs.socket) details.push(`Socket ${specs.socket}`);
  if (specs.ramType) details.push(`Hỗ trợ/chuẩn ${specs.ramType}`);
  if (specs.vram) details.push(`VRAM ${specs.vram}`);
  if (specs.capacity) details.push(`Dung lượng ${specs.capacity}`);
  if (specs.tdp) details.push(`TDP ước tính ${specs.tdp}W`);
  if (specs.wattage) details.push(`Công suất ${specs.wattage}W`);
  if (specs.formFactor) details.push(`Kích thước ${specs.formFactor}`);
  return `${item.name} — ${details.join(', ')}.`;
};

export const enrichComponentData = (type: string, item: RawComponentItem) => {
  let derivedSpecs: IComponentSpecs = {};
  switch (type) {
    case 'cpu':
      derivedSpecs = extractCpuSpecs(item.name, item.brand);
      break;
    case 'mainboard':
      derivedSpecs = extractMainboardSpecs(item.name);
      break;
    case 'ram':
      derivedSpecs = extractRamSpecs(item.name);
      break;
    case 'vga':
      derivedSpecs = extractVgaSpecs(item.name);
      break;
    case 'psu':
      derivedSpecs = extractPsuSpecs(item.name);
      break;
    case 'storage':
      derivedSpecs = extractStorageSpecs(item.name);
      break;
    case 'case':
      derivedSpecs = extractCaseSpecs(item.name);
      break;
    default:
      derivedSpecs = {};
  }

  const specs: IComponentSpecs = { ...derivedSpecs, ...(item.specs || {}) };
  const description = item.description || buildDescription(type, item, specs);

  return {
    ...item,
    type,
    specs,
    description
  };
};
