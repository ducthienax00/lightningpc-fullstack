export interface CompatibilityItemInput {
  id?: string;
  sku?: string;
  name: string;
  brand?: string;
  price: number;
  specs?: Record<string, any>;
  specifications?: Record<string, any>;
}

export interface CompatibilityReportV2 {
  compatible: boolean;
  issues: string[];
  warnings: string[];
  estimatedTdp: number;
  recommendedPsuWatts: number;
  totalPrice: number;
}

const getSpecs = (item?: CompatibilityItemInput | null): Record<string, any> => {
  if (!item) return {};
  return item.specifications || item.specs || {};
};

export const evaluateCompatibilityV2 = (
  selected: Record<string, CompatibilityItemInput | null | undefined>
): CompatibilityReportV2 => {
  const issues: string[] = [];
  const warnings: string[] = [];

  const cpu = selected.cpu || selected.cpus;
  const board = selected.mainboard || selected.mainboards;
  const ram = selected.ram || selected.rams;
  const vga = selected.vga || selected.vgas;
  const psu = selected.psu || selected.psus;
  const pcCase = selected.case || selected.cases;
  const cooler = selected.cooler || selected.coolers;
  const storage = selected.storage || selected.storages;

  const cpuSpecs = getSpecs(cpu);
  const boardSpecs = getSpecs(board);
  const ramSpecs = getSpecs(ram);
  const vgaSpecs = getSpecs(vga);
  const psuSpecs = getSpecs(psu);
  const caseSpecs = getSpecs(pcCase);
  const coolerSpecs = getSpecs(cooler);
  const storageSpecs = getSpecs(storage);

  // 1. CPU <-> Mainboard (Socket + Vendor + Chipset)
  if (cpu && board) {
    if (cpuSpecs.vendor && boardSpecs.vendor && cpuSpecs.vendor !== boardSpecs.vendor) {
      issues.push(
        `Không tương thích nền tảng: CPU ${String(cpuSpecs.vendor).toUpperCase()} không lắp được trên Mainboard ${boardSpecs.socket || boardSpecs.chipset || ''}.`
      );
    } else if (cpuSpecs.socket && boardSpecs.socket && cpuSpecs.socket !== boardSpecs.socket) {
      issues.push(
        `Lệch chuẩn Socket: CPU dùng ${cpuSpecs.socket} nhưng Mainboard hỗ trợ ${boardSpecs.socket}.`
      );
    } else if (
      Array.isArray(cpuSpecs.supportedChipsets) &&
      cpuSpecs.supportedChipsets.length > 0 &&
      boardSpecs.chipset &&
      !cpuSpecs.supportedChipsets.includes(boardSpecs.chipset)
    ) {
      warnings.push(
        `Cần kiểm tra BIOS: Chipset ${boardSpecs.chipset} có thể cần cập nhật BIOS để hỗ trợ ${cpu.name}.`
      );
    }
  }

  // 2. Mainboard <-> RAM (DDR4 vs DDR5 + Dung lượng tối đa)
  const ramGen = ramSpecs.memoryType || ramSpecs.ramType;
  const boardRamGen = boardSpecs.memoryType || boardSpecs.ramType;
  if (ram && ramGen) {
    if (board && boardRamGen && boardRamGen !== ramGen) {
      issues.push(
        `Lệch chuẩn RAM: Mainboard hỗ trợ ${boardRamGen} nhưng bạn đang chọn RAM ${ramGen}.`
      );
    } else if (
      cpu &&
      Array.isArray(cpuSpecs.memorySupport) &&
      cpuSpecs.memorySupport.length > 0 &&
      !cpuSpecs.memorySupport.includes(ramGen)
    ) {
      issues.push(
        `Lệch chuẩn RAM: CPU ${cpu.name} chỉ hỗ trợ ${cpuSpecs.memorySupport.join('/')} nhưng RAM đang chọn là ${ramGen}.`
      );
    }
    if (board && boardSpecs.maxMemoryGb && ramSpecs.capacityGb && ramSpecs.capacityGb > boardSpecs.maxMemoryGb) {
      issues.push(
        `Vượt dung lượng RAM: Kit RAM ${ramSpecs.capacityGb}GB vượt mức tối đa ${boardSpecs.maxMemoryGb}GB của Mainboard.`
      );
    }
  }

  // 3. GPU <-> Case (Chiều dài VGA)
  if (vga && pcCase && vgaSpecs.lengthMm && caseSpecs.maxGpuLengthMm) {
    if (vgaSpecs.lengthMm > caseSpecs.maxGpuLengthMm) {
      issues.push(
        `VGA quá dài: Card dài ${vgaSpecs.lengthMm}mm vượt giới hạn ${caseSpecs.maxGpuLengthMm}mm của Case.`
      );
    }
  }

  // 4. Mainboard <-> Case (Form Factor)
  if (board && pcCase && boardSpecs.formFactor && Array.isArray(caseSpecs.supportedMotherboards)) {
    if (!caseSpecs.supportedMotherboards.includes(boardSpecs.formFactor)) {
      issues.push(
        `Case không vừa Mainboard: Mainboard chuẩn ${boardSpecs.formFactor} không nằm trong danh sách hỗ trợ (${caseSpecs.supportedMotherboards.join(', ')}) của Case.`
      );
    }
  }

  // 5. Cooler <-> CPU Socket & Case
  if (cooler) {
    if (cpu && cpuSpecs.socket && Array.isArray(coolerSpecs.socketSupport)) {
      if (!coolerSpecs.socketSupport.includes(cpuSpecs.socket)) {
        issues.push(
          `Tản nhiệt không khớp Socket: Tản nhiệt không hỗ trợ socket ${cpuSpecs.socket} của CPU.`
        );
      }
    }
    if (pcCase) {
      if (coolerSpecs.heightMm && caseSpecs.maxCoolerHeightMm && coolerSpecs.heightMm > caseSpecs.maxCoolerHeightMm) {
        issues.push(
          `Tản khí quá cao: Tản cao ${coolerSpecs.heightMm}mm vượt mức tối đa ${caseSpecs.maxCoolerHeightMm}mm của Case.`
        );
      }
      if (coolerSpecs.radiatorSizeMm && Array.isArray(caseSpecs.radiatorSupport) && caseSpecs.radiatorSupport.length > 0) {
        const radLabel = `${coolerSpecs.radiatorSizeMm}mm`;
        if (!caseSpecs.radiatorSupport.some((r: string) => r.includes(String(coolerSpecs.radiatorSizeMm)))) {
          issues.push(
            `Case không hỗ trợ Radiator ${radLabel}: Case chỉ hỗ trợ (${caseSpecs.radiatorSupport.join(', ')}).`
          );
        }
      }
    }
  }

  // 6. Storage <-> Mainboard
  if (storage && board && storageSpecs.interface) {
    const iface = String(storageSpecs.interface).toUpperCase();
    if (iface.includes('NVME') || iface.includes('M.2')) {
      if (typeof boardSpecs.m2Slots === 'number' && boardSpecs.m2Slots < 1) {
        issues.push('Mainboard không có khe M.2 cho ổ cứng NVMe đang chọn.');
      }
    } else if (iface.includes('SATA')) {
      if (typeof boardSpecs.sataPorts === 'number' && boardSpecs.sataPorts < 1) {
        issues.push('Mainboard không đủ cổng SATA cho ổ cứng đang chọn.');
      }
    }
  }

  // 7. Tổng TDP & Công suất nguồn PSU khuyến nghị
  let tdp = 0;
  const hasCoreParts = Boolean(cpu || vga || board || ram || storage);
  if (hasCoreParts) tdp += 65;
  if (cpu) tdp += typeof cpuSpecs.tdp === 'number' && cpuSpecs.tdp > 0 ? cpuSpecs.tdp : 65;
  if (vga) tdp += typeof vgaSpecs.tdp === 'number' && vgaSpecs.tdp > 0 ? vgaSpecs.tdp : 100;

  const recommendedPsuWatts = tdp > 0 ? Math.max(450, Math.ceil((tdp * 1.35) / 50) * 50) : 0;

  if (psu && recommendedPsuWatts > 0) {
    const psuWatts = typeof psuSpecs.wattage === 'number' ? psuSpecs.wattage : 0;
    if (psuWatts > 0 && psuWatts < recommendedPsuWatts) {
      issues.push(
        `Công suất nguồn thấp: Nguồn đang chọn (${psuWatts}W) thấp hơn mức khuyến nghị ${recommendedPsuWatts}W.`
      );
    }
  }

  const totalPrice = Object.values(selected).reduce((sum, item) => {
    return sum + (item ? Number(item.price) || 0 : 0);
  }, 0);

  return {
    compatible: issues.length === 0,
    issues,
    warnings,
    estimatedTdp: tdp,
    recommendedPsuWatts,
    totalPrice
  };
};
