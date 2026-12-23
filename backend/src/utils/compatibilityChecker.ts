import { IComponent } from '../models/Component';

export interface CompatibilityReport {
  compatible: boolean;
  issues: string[];
  estimatedTdp: number;
  recommendedPsuWatts: number;
  totalPrice: number;
}

export const evaluateBuildCompatibility = (
  selected: Record<string, IComponent | null | undefined>
): CompatibilityReport => {
  const issues: string[] = [];
  const cpu = selected.cpu;
  const board = selected.mainboard;
  const ram = selected.ram;
  const vga = selected.vga;
  const psu = selected.psu;

  // 1. Kiểm tra tương thích CPU & Mainboard (hãng + socket)
  if (cpu && board) {
    const cpuVendor = cpu.specs?.vendor;
    const cpuSocket = cpu.specs?.socket;
    const boardVendor = board.specs?.vendor;
    const boardSocket = board.specs?.socket;

    if (cpuVendor && boardVendor && cpuVendor !== boardVendor) {
      issues.push(
        `Không tương thích nền tảng: CPU ${cpuVendor.toUpperCase()} không lắp được trên Mainboard chipset ${boardSocket || boardVendor.toUpperCase()}.`
      );
    } else if (cpuSocket && boardSocket && cpuSocket !== boardSocket) {
      issues.push(
        `Lệch chuẩn Socket: CPU dùng ${cpuSocket} nhưng Mainboard hỗ trợ ${boardSocket}.`
      );
    }
  }

  // 2. Kiểm tra chuẩn RAM (DDR4 vs DDR5)
  if (ram?.specs?.ramType) {
    const selectedRamGen = ram.specs.ramType;
    if (board?.specs?.ramType && board.specs.ramType !== selectedRamGen) {
      issues.push(
        `Lệch chuẩn RAM: Mainboard hỗ trợ ${board.specs.ramType} nhưng bạn đang chọn thanh RAM ${selectedRamGen}.`
      );
    } else if (cpu?.specs?.ramType && cpu.specs.ramType !== selectedRamGen) {
      issues.push(
        `Lệch chuẩn RAM: Dòng CPU (${cpu.specs.socket || cpu.brand}) yêu cầu ${cpu.specs.ramType} nhưng RAM đang chọn là ${selectedRamGen}.`
      );
    }
  }

  // 3. Ước tính TDP & Công suất nguồn khuyến nghị (biên độ an toàn 35%)
  let tdp = 0;
  const hasCoreParts = Boolean(cpu || vga || board || ram || selected.storage);
  if (hasCoreParts) {
    tdp += 65; // Mức nền hệ thống (quạt, NVMe, mainboard, ngoại vi)
  }
  if (cpu) {
    tdp += typeof cpu.specs?.tdp === 'number' && cpu.specs.tdp > 0 ? cpu.specs.tdp : 65;
  }
  if (vga) {
    tdp += typeof vga.specs?.tdp === 'number' && vga.specs.tdp > 0 ? vga.specs.tdp : 100;
  }

  const recommendedPsuWatts = tdp > 0 ? Math.max(450, Math.ceil((tdp * 1.35) / 50) * 50) : 0;

  if (psu && recommendedPsuWatts > 0) {
    const psuWatts = typeof psu.specs?.wattage === 'number' ? psu.specs.wattage : 0;
    if (psuWatts > 0 && psuWatts < recommendedPsuWatts) {
      issues.push(
        `Công suất nguồn thấp: Nguồn đang chọn (${psuWatts}W) thấp hơn mức khuyến nghị ${recommendedPsuWatts}W cho cấu hình này.`
      );
    }
  }

  const totalPrice = Object.values(selected).reduce((sum, item) => {
    return sum + (item ? Number(item.price) || 0 : 0);
  }, 0);

  return {
    compatible: issues.length === 0,
    issues,
    estimatedTdp: tdp,
    recommendedPsuWatts,
    totalPrice
  };
};
