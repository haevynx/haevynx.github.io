import type { Localized } from './portfolioData';

export interface ShowcaseShot {
  src: string;
  alt: string;
  title: Localized;
  caption: Localized;
  aspect: 'phone' | 'desktop';
  tag?: string;
}

export const PROJECT_ICONS: Record<'bookly' | 'roamly', string> = {
  bookly: '/screenshots/bookly-icon.webp',
  roamly: '/screenshots/roamly-icon.webp',
};

export const BOOKLY_MOBILE_SHOTS: ShowcaseShot[] = [
  {
    src: '/screenshots/bookly-mobile-home-dark.webp',
    alt: 'Bookly Mobile — Home Discovery in Dark Mode with iOS 26 Liquid Glass Tab Bar',
    title: { vi: 'Home Discovery (Dark)', en: 'Home Discovery (Dark)' },
    caption: {
      vi: 'Bare React Native 0.88 + iOS 26 Liquid Glass Tab Bar, định vị GPS tính khoảng cách Haversine.',
      en: 'Bare React Native 0.88 + native iOS 26 Liquid Glass Tab Bar with GPS Haversine discovery.',
    },
    aspect: 'phone',
    tag: '01',
  },
  {
    src: '/screenshots/bookly-mobile-search.webp',
    alt: 'Bookly Mobile — Search and Live Available Time Slots in Light Mode',
    title: { vi: 'Tìm kiếm & Slot trống', en: 'Search & Live Slots' },
    caption: {
      vi: 'Lọc chi nhánh trống hôm nay kèm các khung giờ sớm nhất (09:00–09:45) lấy trực tiếp từ AvailabilityService.',
      en: 'Real-time availability filter showing earliest bookable slots directly from AvailabilityService.',
    },
    aspect: 'phone',
    tag: '02',
  },
  {
    src: '/screenshots/bookly-mobile-branch.webp',
    alt: 'Bookly Mobile — Branch Detail for The Craft District 3 with Stylists and Booking CTA',
    title: { vi: 'Chi tiết chi nhánh', en: 'Branch & Barbers' },
    caption: {
      vi: 'Thông tin chi nhánh, chính sách hủy/đổi lịch, đội ngũ Master/Senior Barber và CTA đặt lịch tức thì.',
      en: 'Branch overview, cancellation policy, barber roster, 1-on-1 chat & sticky instant booking CTA.',
    },
    aspect: 'phone',
    tag: '03',
  },
  {
    src: '/screenshots/bookly-mobile-voucher.webp',
    alt: 'Bookly Mobile — Booking Confirmation with Applied LUMI100K Voucher Discount',
    title: { vi: 'Xác nhận & Voucher', en: 'Checkout & Voucher' },
    caption: {
      vi: 'Áp mã giảm giá LUMI100K (-100.000đ) bảo vệ giới hạn nguyên tử, ghi chú cho thợ và Idempotency-Key.',
      en: 'Atomic voucher application (LUMI100K -100k VND), stylist note & Idempotency-Key submission.',
    },
    aspect: 'phone',
    tag: '04',
  },
  {
    src: '/screenshots/bookly-mobile-qr.webp',
    alt: 'Bookly Mobile — Booking Confirmed Boarding Pass with ISO QR Check-in Code',
    title: { vi: 'Vé QR Check-in', en: 'QR Boarding Pass' },
    caption: {
      vi: 'Vé điện tử xác nhận lịch hẹn kèm mã QR Check-in chuẩn ISO (BK-261205-AE19) quét trực tiếp tại quầy.',
      en: 'Confirmed booking pass with ISO-standard QR Check-in code scanned directly by reception.',
    },
    aspect: 'phone',
    tag: '05',
  },
  {
    src: '/screenshots/bookly-mobile-loyalty.webp',
    alt: 'Bookly Mobile — Bookly Member Loyalty Stamp Cards',
    title: { vi: 'Thẻ tích tem Loyalty', en: 'Loyalty Stamp Cards' },
    caption: {
      vi: 'Tự động tích tem sau mỗi lịch hoàn thành (4/5 tem), đổi 5 tem nhận ngay voucher giảm 50.000đ.',
      en: 'Auto-awarded stamps per completed visit (4/5 stamps), redeemable for a 50,000 VND reward voucher.',
    },
    aspect: 'phone',
    tag: '06',
  },
];

export const BOOKLY_ADMIN_SHOTS: ShowcaseShot[] = [
  {
    src: '/screenshots/bookly-admin-dark.webp',
    alt: 'Bookly Web Admin — Executive Revenue Dashboard in Dark Mode with 30-day Spline Curve and 7x4 Heatmap',
    title: { vi: 'Executive Dashboard (Dark)', en: 'Executive Dashboard (Dark)' },
    caption: {
      vi: 'SQL Aggregation thời gian thực (63,3M ₫ · 308 lịch), biểu đồ doanh thu 30 ngày, Heatmap Giờ vàng 7×4 và Top dịch vụ.',
      en: 'Real-time SQL aggregation (63.3M VND · 308 bookings), 30-day Spline curve, 7×4 peak-hour Heatmap & Top Services.',
    },
    aspect: 'desktop',
    tag: 'DARK',
  },
  {
    src: '/screenshots/bookly-admin-light.webp',
    alt: 'Bookly Web Admin — Executive Dashboard in Light Mode',
    title: { vi: 'Executive Dashboard (Light)', en: 'Executive Dashboard (Light)' },
    caption: {
      vi: 'Chuyển đổi Dark/Light đồng bộ @bookly/design-tokens, bảng tính hoa hồng thợ & xuất Excel .xlsx có định dạng.',
      en: 'Dual-theme parity via @bookly/design-tokens, staff commission ledger & styled OpenXML .xlsx export.',
    },
    aspect: 'desktop',
    tag: 'LIGHT',
  },
  {
    src: '/screenshots/bookly-admin-timeline.webp',
    alt: 'Bookly Web Admin — Staff Resource Timeline with 22 Bookings Today',
    title: { vi: 'Lịch thợ hôm nay (22 lịch)', en: 'Staff Timeline (22 Bookings)' },
    caption: {
      vi: 'Điều phối lịch theo từng cột chuyên viên, tạo lịch Walk-in 3 lớp chống trùng & quét QR Check-in bằng camera.',
      en: 'Per-stylist resource grid with 3-layer Walk-in booking creation & live camera QR Check-in.',
    },
    aspect: 'desktop',
    tag: 'TIMELINE',
  },
  {
    src: '/screenshots/bookly-admin-kanban.webp',
    alt: 'Bookly Web Admin — 4-Column Bookings Kanban State Machine',
    title: { vi: 'Bảng Kanban (4 trạng thái)', en: '4-Column Kanban Board' },
    caption: {
      vi: 'Quản lý State Machine trọn vẹn: Chờ duyệt → Đã xác nhận → Đang phục vụ → Hoàn thành & Quầy thu ngân POS.',
      en: 'Full booking state machine across Pending, Confirmed, In-Progress & Completed with POS checkout.',
    },
    aspect: 'desktop',
    tag: 'KANBAN',
  },
  {
    src: '/screenshots/bookly-admin-crm.webp',
    alt: 'Bookly Web Admin — CRM Customers LTV and Loyalty Stamps',
    title: { vi: 'CRM Khách hàng & LTV', en: 'Customer CRM & Loyalty' },
    caption: {
      vi: 'Danh bạ 46 khách hàng, 43 VIP, LTV 63,3M ₫, thẻ tích tem 5/5 và sổ cái kiểm toán điều chỉnh tem (Owner-only).',
      en: 'Customer directory with 63.3M VND LTV, VIP segmentation, 5/5 stamp progress & audited manual adjustments.',
    },
    aspect: 'desktop',
    tag: 'CRM',
  },
  {
    src: '/screenshots/bookly-admin-packages.webp',
    alt: 'Bookly Web Admin — Multi-Session Service Packages and Retention',
    title: { vi: 'Gói liệu trình & Thẻ buổi', en: 'Multi-Session Packages' },
    caption: {
      vi: 'Tạo gói combo 5–10 buổi tiết kiệm đến 21%, tự động trừ và hoàn buổi nguyên tử khi khách đặt/hủy lịch.',
      en: '5–10 session retention bundles with atomic balance deduction on booking and automatic refund on cancel.',
    },
    aspect: 'desktop',
    tag: 'RETENTION',
  },
];

export const ROAMLY_AI_SHOTS: ShowcaseShot[] = [
  {
    src: '/screenshots/roamly-home-light.webp',
    alt: 'Roamly — Editorial Home & Curated Discovery in Light Mode',
    title: { vi: 'Home Discovery (VI · Light)', en: 'Home Discovery (VI · Light)' },
    caption: {
      vi: 'Giao diện Porcelain Light chuẩn Apple HIG, gợi ý điểm đến Phú Quốc/Đà Lạt và thẻ chuyến đi sẵn sàng Offline.',
      en: 'Airy Porcelain Light UI with curated Vietnam destinations and offline-ready trip cards.',
    },
    aspect: 'phone',
    tag: '01',
  },
  {
    src: '/screenshots/roamly-home-dark.webp',
    alt: 'Roamly — Home Discovery in Dark Mode and English',
    title: { vi: 'Home Discovery (EN · Dark)', en: 'Home Discovery (EN · Dark)' },
    caption: {
      vi: 'OLED Dark Mode kết hợp Acid Lime #DCF95C, chuyển đổi tức thì song ngữ Việt / Anh (l10n).',
      en: 'OLED Obsidian Dark paired with Acid Lime #DCF95C and instant Vietnamese/English switching.',
    },
    aspect: 'phone',
    tag: '02',
  },
  {
    src: '/screenshots/roamly-ai-wizard.webp',
    alt: 'Roamly — AI Trip Generator Wizard with Budget Slider and Offline Toggle',
    title: { vi: 'AI Trip Wizard', en: 'AI Trip Wizard' },
    caption: {
      vi: 'Chọn ngân sách, số ngày, gu du lịch (Ẩm thực, Cà phê, Thiên nhiên) và bật tự động tải bản đồ Offline.',
      en: 'Configure budget range, duration, travel vibes & automatic offline vector pack pre-download.',
    },
    aspect: 'phone',
    tag: '03',
  },
  {
    src: '/screenshots/roamly-trip-detail.webp',
    alt: 'Roamly — Dark Mode Trip Command Center with Weather and AI Swap',
    title: { vi: 'Trip Command Center', en: 'Trip Command Center' },
    caption: {
      vi: 'Hub 4 tab (Lịch trình · Chi tiêu · Hành lý · Vé), dự báo thời tiết thực, Tối ưu đường và nút Đổi AI từng điểm.',
      en: '4-tab trip hub (Itinerary, Budget, Packing, Vault) with live weather, route optimizer & 1-tap AI Swap.',
    },
    aspect: 'phone',
    tag: '04',
  },
  {
    src: '/screenshots/roamly-ai-copilot.webp',
    alt: 'Roamly — Conversational AI Co-pilot Stop Swap Bottom Sheet',
    title: { vi: 'AI Co-pilot Đổi điểm', en: 'AI Co-pilot Swap' },
    caption: {
      vi: 'Đổi nhanh một điểm dừng theo ngữ cảnh (quán cà phê view đẹp, rẻ hơn, ít đông) dựa trên tọa độ thật PostGIS.',
      en: 'Swap any stop conversationally with real PostGIS-verified alternatives in one tap.',
    },
    aspect: 'phone',
    tag: '05',
  },
];

export const ROAMLY_MAP_SHOTS: ShowcaseShot[] = [
  {
    src: '/screenshots/roamly-map-phuquoc.webp',
    alt: 'Roamly — Custom Apple-Style Vector Map of Phu Quoc with OSRM Driving Route',
    title: { vi: 'Bản đồ Phú Quốc & OSRM', en: 'Phú Quốc OSRM Map' },
    caption: {
      vi: 'Bản đồ vector MapLibre GL vẽ tuyến lái xe OSRM thực tế 3 lớp phát sáng, ghim số thứ tự và callout nổi.',
      en: 'Custom Apple-style MapLibre GL vector map with glowing OSRM road routing & floating callout pills.',
    },
    aspect: 'phone',
    tag: 'MAP',
  },
  {
    src: '/screenshots/roamly-map-hoian.webp',
    alt: 'Roamly — Interactive Hoi An Map Command Dock',
    title: { vi: 'Hội An Command Dock', en: 'Hội An Command Dock' },
    caption: {
      vi: 'Chuyển đổi ngày ngay trên bản đồ, vòng tiến độ điểm dừng (1/3) và cụm điều khiển kính mờ bên phải.',
      en: 'Inline day switcher, stop progress ring (1/3), and floating frosted map controls.',
    },
    aspect: 'phone',
    tag: 'DOCK',
  },
  {
    src: '/screenshots/roamly-map-offline.webp',
    alt: 'Roamly — Offline PMTiles Vector Map Pack in Obsidian Night Style',
    title: { vi: 'Gói Offline .pmtiles', en: 'Offline .pmtiles Pack' },
    caption: {
      vi: 'Phong cách bản đồ Obsidian Night kèm tải gói thành phố Đà Lạt (16.4 MB) hoạt động 100% không cần mạng.',
      en: 'Obsidian Night vector style with compact regional .pmtiles packs (16.4 MB) for zero-signal travel.',
    },
    aspect: 'phone',
    tag: 'OFFLINE',
  },
  {
    src: '/screenshots/roamly-pro-settings.webp',
    alt: 'Roamly — Pro Subscription, Multi-Currency FX and Language Preferences',
    title: { vi: 'Roamly Pro & FX', en: 'Roamly Pro & FX' },
    caption: {
      vi: 'Quản lý gói Roamly Pro (RevenueCat), chuyển đổi ngôn ngữ VI/EN, giao diện Sáng/Tối và tỷ giá đa tiền tệ.',
      en: 'RevenueCat Pro entitlements, VI/EN localization, Light/Dark switch & live multi-currency FX.',
    },
    aspect: 'phone',
    tag: 'PRO',
  },
];
