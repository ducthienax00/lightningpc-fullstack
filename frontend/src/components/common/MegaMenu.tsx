import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Cpu,
  Layers,
  Tv,
  HardDrive,
  Monitor,
  Keyboard,
  Sparkles,
  ArrowRight,
  Flame,
  CheckCircle2
} from 'lucide-react';
import { formatVND } from '../../lib/formatters';

export interface MegaMenuItem {
  key: string;
  label: string;
  iconName?: string;
  columns: {
    title: string;
    items: { label: string; link: string }[];
  }[];
  bestSellers: {
    id: string;
    name: string;
    price: number;
    image: string;
    link: string;
  }[];
}

export const MEGA_MENU_DATA: Record<string, MegaMenuItem> = {
  pc: {
    key: 'pc',
    label: 'PC',
    columns: [
      {
        title: 'PC GAMING',
        items: [
          { label: 'PC Gaming Theo Game', link: '/pc?search=gaming' },
          { label: 'Chọn PC Gaming theo giá', link: '/pc' },
          { label: 'PC Gaming Cyberpunk / Wukong', link: '/pc?search=RTX' },
          { label: 'PC Gaming Esports 240Hz', link: '/pc?search=i5' }
        ]
      },
      {
        title: 'PC ĐỒ HOẠ - LÀM VIỆC',
        items: [
          { label: 'Server - Máy ảo hóa', link: '/pc?search=server' },
          { label: 'Máy Tính Đồ Họa 3D / Render', link: '/pc?search=đồ+họa' },
          { label: 'Build PC Custom theo yêu cầu', link: '/builder' },
          { label: 'Workstation Kiến Trúc - Premiere 4K', link: '/pc?search=i7' }
        ]
      },
      {
        title: 'PC VĂN PHÒNG',
        items: [
          { label: 'Mini PC Nhỏ Gọn', link: '/pc?search=mini' },
          { label: 'PC Văn Phòng Tiết Kiệm Điện', link: '/pc?search=i3' },
          { label: 'PC Đồng Bộ Doanh Nghiệp', link: '/pc' }
        ]
      },
      {
        title: 'PC AI - TRÍ TUỆ NHÂN TẠO',
        items: [
          { label: 'PC AI Deep Learning / LLM', link: '/pc?search=AI' },
          { label: 'PC Dual RTX 4090 48GB VRAM', link: '/pc?search=4090' },
          { label: 'PC AI Core Ultra Thế Hệ Mới', link: '/pc?search=ultra' }
        ]
      }
    ],
    bestSellers: [
      {
        id: 'pc-bs-01',
        name: 'Bộ PC Đồ Họa Intel Core Ultra 7 265K, RAM 32GB, RTX 4070 SUPER...',
        price: 53000000,
        image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=300',
        link: '/pc'
      },
      {
        id: 'pc-bs-02',
        name: 'Bộ PC Đồ Họa Intel Core i7-14700F, Ram 16GB, RTX 4060 Ti 8GB...',
        price: 40740000,
        image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=300',
        link: '/pc'
      }
    ]
  },

  laptop: {
    key: 'laptop',
    label: 'Laptop',
    columns: [
      {
        title: 'LAPTOP GAMING',
        items: [
          { label: 'Laptop ASUS ROG / TUF Gaming', link: '/laptop?brand=ASUS' },
          { label: 'Laptop Acer Nitro / Predator', link: '/laptop?brand=Acer' },
          { label: 'Laptop MSI Gaming Series', link: '/laptop?brand=MSI' },
          { label: 'Laptop Lenovo Legion / LOQ', link: '/laptop?brand=Lenovo' }
        ]
      },
      {
        title: 'THEO CẤU HÌNH GPU',
        items: [
          { label: 'Laptop RTX 4050 / RTX 4060', link: '/laptop?search=4060' },
          { label: 'Laptop RTX 4070 / RTX 4080', link: '/laptop?search=4070' },
          { label: 'Laptop Intel Core i7 / i9 Gen 14', link: '/laptop?search=i7' },
          { label: 'Laptop AMD Ryzen 7 / Ryzen 9', link: '/laptop?search=ryzen' }
        ]
      },
      {
        title: 'LAPTOP VĂN PHÒNG & MỎNG NHẸ',
        items: [
          { label: 'Laptop Mỏng Nhẹ Dưới 1.3kg', link: '/laptop' },
          { label: 'Laptop Pin Trâu Trên 8 Giờ', link: '/laptop' },
          { label: 'Laptop Sinh Viên Giá Rẻ Dưới 15 Triệu', link: '/laptop?maxPrice=15000000' }
        ]
      }
    ],
    bestSellers: [
      {
        id: 'lt-bs-01',
        name: 'Laptop Gaming ASUS ROG Strix G16 G614JVR Core i9 14900HX, RTX 4080',
        price: 54990000,
        image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=300',
        link: '/laptop'
      },
      {
        id: 'lt-bs-02',
        name: 'Laptop Acer Nitro 5 Tiger AN515 Core i5 12500H, RTX 3050 4GB',
        price: 17490000,
        image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=300',
        link: '/laptop'
      }
    ]
  },

  components: {
    key: 'components',
    label: 'Linh kiện PC',
    columns: [
      {
        title: 'CPU - BỘ VI XỬ LÝ',
        items: [
          { label: 'Intel Gen 12, 13, 14 (i3 -> i9)', link: '/components?type=cpu&search=Intel' },
          { label: 'Intel Core Ultra 5, 7, 9 (LGA1851)', link: '/components?type=cpu&search=Ultra' },
          { label: 'AMD Ryzen AM5 (Ryzen 7000 & 9000)', link: '/components?type=cpu&search=AMD' },
          { label: 'AMD Ryzen 7 7800X3D / 9800X3D', link: '/components?type=cpu&search=X3D' },
          { label: 'Xem tất cả CPU', link: '/components?type=cpu' }
        ]
      },
      {
        title: 'BO MẠCH CHỦ (MAINBOARD)',
        items: [
          { label: 'Mainboard Intel B760 / Z790 / Z890', link: '/components?type=mainboard&search=Intel' },
          { label: 'Mainboard AMD B650 / X670E / X870E', link: '/components?type=mainboard&search=AMD' },
          { label: 'Bo Mạch Chủ ASUS / MSI / GIGABYTE', link: '/components?type=mainboard' },
          { label: 'Bo Mạch Chủ ASRock / Colorful', link: '/components?type=mainboard' },
          { label: 'Xem tất cả Bo Mạch Chủ', link: '/components?type=mainboard' }
        ]
      },
      {
        title: 'BỘ NHỚ TRONG (RAM)',
        items: [
          { label: 'RAM DDR4 3200MHz Corsair / Kingston', link: '/components?type=ram&search=DDR4' },
          { label: 'RAM DDR5 5600MHz - 6400MHz RGB', link: '/components?type=ram&search=DDR5' },
          { label: 'RAM RGB Trident Z5 / Dominator', link: '/components?type=ram&search=RGB' },
          { label: 'RAM Dung Lượng 16GB / 32GB / 64GB', link: '/components?type=ram' },
          { label: 'Xem tất cả RAM PC', link: '/components?type=ram' }
        ]
      },
      {
        title: 'CARD ĐỒ HỌA (VGA)',
        items: [
          { label: 'NVIDIA RTX 4060 / 4060 Ti', link: '/components?type=vga&search=4060' },
          { label: 'NVIDIA RTX 4070 SUPER / 4070 Ti SUPER', link: '/components?type=vga&search=4070' },
          { label: 'NVIDIA RTX 4080 SUPER / RTX 4090', link: '/components?type=vga&search=40' },
          { label: 'AMD Radeon RX 6600 / 7700XT / 7900XTX', link: '/components?type=vga&search=Radeon' },
          { label: 'Intel Arc A380 / A580 / A750 / A770', link: '/components?type=vga&search=Arc' }
        ]
      },
      {
        title: 'VỎ MÁY TÍNH (CASE)',
        items: [
          { label: 'Case Bể Cá Kính Cong Panorama M-ATX / ATX', link: '/components?type=case&search=Bể+Cá' },
          { label: 'Case Airflow Lưới Thoáng Deepcool / Montech', link: '/components?type=case&search=Airflow' },
          { label: 'Case Cao Cấp ASUS ROG / NZXT / Lian Li', link: '/components?type=case' },
          { label: 'Case Mini-ITX Nhỏ Gọn Để Bàn', link: '/components?type=case' },
          { label: 'Xem tất cả Vỏ Case', link: '/components?type=case' }
        ]
      },
      {
        title: 'TẢN NHIỆT CPU (COOLER)',
        items: [
          { label: 'Tản nhiệt nước AIO 240 / 360 có màn hình LCD', link: '/components?type=cooler&search=LCD' },
          { label: 'Tản nhiệt khí tháp đôi Thermalright / Deepcool', link: '/components?type=cooler&search=khí' },
          { label: 'Tản nhiệt cao cấp NZXT Kraken / ROG Ryujin', link: '/components?type=cooler' },
          { label: 'Quạt tản nhiệt Fan Case ARGB', link: '/components?type=cooler' },
          { label: 'Xem tất cả Tản Nhiệt', link: '/components?type=cooler' }
        ]
      },
      {
        title: 'Ổ CỨNG LƯU TRỮ (SSD / HDD)',
        items: [
          { label: 'SSD M.2 PCIe Gen 4 Siêu Tốc (Samsung / WD)', link: '/components?type=storage&search=Gen4' },
          { label: 'SSD M.2 PCIe Gen 5 Đỉnh Cao 11.700MB/s', link: '/components?type=storage&search=Gen5' },
          { label: 'SSD Dung Lượng 500GB / 1TB / 2TB', link: '/components?type=storage' },
          { label: 'Ổ cứng HDD Western Digital / Seagate 2TB - 4TB', link: '/components?type=storage&search=HDD' },
          { label: 'Xem tất cả Ổ Cứng', link: '/components?type=storage' }
        ]
      },
      {
        title: 'NGUỒN MÁY TÍNH (PSU)',
        items: [
          { label: 'Nguồn 550W - 650W Chuẩn 80 Plus Bronze', link: '/components?type=psu&search=Bronze' },
          { label: 'Nguồn 750W - 850W Chuẩn Gold Full Modular', link: '/components?type=psu&search=Gold' },
          { label: 'Nguồn Chuẩn Mới ATX 3.0 & PCIe 5.0', link: '/components?type=psu&search=ATX' },
          { label: 'Nguồn Corsair / MSI / ASUS TUF / Seasonic', link: '/components?type=psu' },
          { label: 'Xem tất cả Nguồn PSU', link: '/components?type=psu' }
        ]
      }
    ],
    bestSellers: []
  },

  monitor: {
    key: 'monitor',
    label: 'Màn hình',
    columns: [
      {
        title: 'CHỌN THEO HÃNG',
        items: [
          { label: 'Màn hình ASUS', link: '/components?type=monitor&search=ASUS' },
          { label: 'Màn hình MSI', link: '/components?type=monitor&search=MSI' },
          { label: 'Màn hình ViewSonic', link: '/components?type=monitor&search=ViewSonic' },
          { label: 'Màn hình Samsung', link: '/components?type=monitor&search=Samsung' },
          { label: 'Màn hình LG', link: '/components?type=monitor&search=LG' },
          { label: 'Màn hình Gigabyte', link: '/components?type=monitor&search=Gigabyte' },
          { label: 'Màn hình AOC', link: '/components?type=monitor&search=AOC' }
        ]
      },
      {
        title: 'CHỌN THEO KÍCH THƯỚC',
        items: [
          { label: 'Màn hình 24 inches (Tiêu chuẩn Esport)', link: '/components?type=monitor&search=24' },
          { label: 'Màn hình 27 inches (Phổ thông)', link: '/components?type=monitor&search=27' },
          { label: 'Màn hình 32 inches (Cực lớn)', link: '/components?type=monitor&search=32' },
          { label: 'Màn hình > 34 inches (Ultrawide)', link: '/components?type=monitor&search=34' }
        ]
      },
      {
        title: 'CHỌN ĐỘ PHÂN GIẢI',
        items: [
          { label: '1920 x 1080 (FHD)', link: '/components?type=monitor&search=FHD' },
          { label: '2560 x 1440 (QHD 2K)', link: '/components?type=monitor&search=2K' },
          { label: '3440 x 1440 (WQHD Ultrawide)', link: '/components?type=monitor&search=Ultrawide' },
          { label: '3840 x 2160 (UHD 4K Đồ Họa)', link: '/components?type=monitor&search=4K' }
        ]
      },
      {
        title: 'CHỌN TẦN SỐ QUÉT',
        items: [
          { label: '100 Hz (Mượt mà văn phòng)', link: '/components?type=monitor&search=100Hz' },
          { label: '144 Hz - 165 Hz (Chuẩn Gaming)', link: '/components?type=monitor&search=165Hz' },
          { label: '180 Hz (Thế hệ mới phổ biến)', link: '/components?type=monitor&search=180Hz' },
          { label: '240 Hz - 360 Hz (Esports Đỉnh Cao)', link: '/components?type=monitor&search=240Hz' }
        ]
      }
    ],
    bestSellers: [
      {
        id: 'mon-bs-01',
        name: 'Màn hình Gigabyte GS25F2 (24.5 inch | FHD | Fast IPS | 180Hz)',
        price: 2690000,
        image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300',
        link: '/components?type=monitor'
      },
      {
        id: 'mon-bs-02',
        name: 'Màn hình AOC Graphic Pro Q27U3CV/74 (27 inch, Nano IPS 2K, DCI-P3 100%)',
        price: 5500000,
        image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300',
        link: '/components?type=monitor'
      }
    ]
  },

  gear: {
    key: 'gear',
    label: 'Phím chuột ghế gear',
    columns: [
      {
        title: 'MOUSE - CHUỘT',
        items: [
          { label: 'Hãng Logitech', link: '/components?type=gear&brand=Logitech&search=Chuột' },
          { label: 'Hãng Razer', link: '/components?type=gear&brand=Razer&search=Chuột' },
          { label: 'Hãng VXE', link: '/components?type=gear&brand=VXE' },
          { label: 'Hãng Attack Shark', link: '/components?type=gear&brand=Attack+Shark' },
          { label: 'Xem tất cả Chuột Gaming', link: '/components?type=gear&search=Chuột' }
        ]
      },
      {
        title: 'BÀN PHÍM CƠ',
        items: [
          { label: 'Hãng Logitech', link: '/components?type=gear&brand=Logitech&search=Bàn+phím' },
          { label: 'Hãng Razer', link: '/components?type=gear&brand=Razer&search=Bàn+phím' },
          { label: 'Hãng Akko', link: '/components?type=gear&brand=Akko' },
          { label: 'Hãng Keychron', link: '/components?type=gear&brand=Keychron' },
          { label: 'Hãng DareU', link: '/components?type=gear&brand=DareU' },
          { label: 'Xem tất cả Bàn Phím Cơ', link: '/components?type=gear&search=Bàn+phím' }
        ]
      },
      {
        title: 'THIẾT BỊ ÂM THANH',
        items: [
          { label: 'Hãng HyperX', link: '/components?type=accessories&brand=HyperX' },
          { label: 'Hãng Logitech', link: '/components?type=accessories&brand=Logitech' },
          { label: 'Hãng Razer', link: '/components?type=accessories&brand=Razer' },
          { label: 'Xem tất cả Tai Nghe Gaming', link: '/components?type=accessories' }
        ]
      },
      {
        title: 'GHẾ GAMING & PHỤ KIỆN',
        items: [
          { label: 'Hãng GearVN (Lót chuột)', link: '/components?type=accessories&brand=GearVN' },
          { label: 'Ghế Công Thái Học & Gaming', link: '/components?type=accessories&search=Ghế' },
          { label: 'Tay Cầm Chơi Game Xbox / PS5', link: '/components?type=accessories&search=Tay+cầm' },
          { label: 'Webcam Livestream HD', link: '/components?type=accessories&search=Webcam' },
          { label: 'Bàn Nâng Hạ SmartDesk (Sắp về)', link: '/components?type=accessories&search=SmartDesk' }
        ]
      }
    ],
    bestSellers: [
      {
        id: 'gear-bs-01',
        name: 'Chuột Gaming không dây Logitech G PRO X Superlight 2 (60g)',
        price: 3490000,
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300',
        link: '/components?type=gear&brand=Logitech'
      },
      {
        id: 'gear-bs-02',
        name: 'Tai nghe Kingston HyperX Cloud II 7.1 Âm Thanh Vòm Huyền Thoại',
        price: 1690000,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300',
        link: '/components?type=accessories&brand=HyperX'
      }
    ]
  }
};

interface MegaMenuDropdownProps {
  categoryKey: string;
  onClose?: () => void;
}

export const MegaMenuDropdown: React.FC<MegaMenuDropdownProps> = ({ categoryKey, onClose }) => {
  const data = MEGA_MENU_DATA[categoryKey];
  if (!data) return null;

  const hasBestSellers = Boolean(data.bestSellers && data.bestSellers.length > 0);

  return (
    <div className="mega-menu-dropdown" onMouseLeave={onClose}>
      <div className={`mega-menu-container ${hasBestSellers ? '' : 'no-bestseller'}`}>
        {/* Cột Danh mục liên kết đa cột */}
        <div className={`mega-menu-columns-grid ${hasBestSellers ? '' : 'full-grid-8'}`}>
          {data.columns.map((col, cIdx) => (
            <div key={cIdx} className="mega-menu-col">
              <h4 className="mega-col-title">{col.title}</h4>
              <ul className="mega-col-list">
                {col.items.map((it, iIdx) => (
                  <li key={iIdx}>
                    <Link to={it.link} onClick={onClose} className="mega-item-link">
                      {it.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Cột bên phải: SẢN PHẨM BÁN CHẠY NHẤT */}
        {hasBestSellers && (
          <div className="mega-menu-bestseller-col">
            <h4 className="bestseller-heading">
              <Flame size={18} className="text-orange" />
              <span>Bán chạy nhất</span>
            </h4>
            <div className="bestseller-items-list">
              {data.bestSellers!.map((prod) => (
                <Link
                  key={prod.id}
                  to={prod.link}
                  onClick={onClose}
                  className="bestseller-card-mini"
                >
                  <img src={prod.image} alt={prod.name} className="bs-mini-img" />
                  <div className="bs-mini-info">
                    <span className="bs-mini-name">{prod.name}</span>
                    <strong className="bs-mini-price">{formatVND(prod.price)}</strong>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MegaMenuDropdown;

