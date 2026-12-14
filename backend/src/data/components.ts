// =================================================================
// KHO LINH KIỆN PC BUILDER ĐỒ SỘ (11 NHÓM - CHUẨN CHÍNH HÃNG 100%)
// Tác giả: Hoàng Đức Thiện
// Đã module hóa thành các file riêng biệt:
// cpus.ts, mainboards.ts, rams.ts, vgas.ts, storages.ts,
// psus.ts, cases.ts, coolers.ts, monitors.ts, gears.ts, accessories.ts
// =================================================================

import cpus, { ComponentItem } from './cpus';
import mainboards from './mainboards';
import rams from './rams';
import vgas from './vgas';
import storages from './storages';
import psus from './psus';
import cases from './cases';
import coolers from './coolers';
import monitors from './monitors';
import gears from './gears';
import accessories from './accessories';

export {
  ComponentItem,
  cpus,
  mainboards,
  rams,
  vgas,
  storages,
  psus,
  cases,
  coolers,
  monitors,
  gears,
  accessories
};

export const components: Record<string, ComponentItem[]> = {
  cpu: cpus,
  mainboard: mainboards,
  ram: rams,
  vga: vgas,
  storage: storages,
  psu: psus,
  case: cases,
  cooler: coolers,
  monitor: monitors,
  gear: gears,
  accessories: accessories
};

export default components;
