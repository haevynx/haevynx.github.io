import type { Locale } from '../hooks/useAppContext';

export type Localized<T = string> = Record<Locale, T>;

export interface ProjectMetric {
  value: string;
  label: Localized;
}

export interface ArchitectureLayer {
  name: string;
  tech: string;
  detail: Localized;
}

export interface EngineeringChallenge {
  title: Localized;
  problem: Localized;
  solution: Localized;
}

export interface ProjectItem {
  id: 'bookly' | 'roamly' | 'sellsmart' | 'healthmate';
  featured: boolean;
  category: ('fullstack' | 'react-native' | 'flutter')[];
  name: string;
  tagline: Localized;
  period: string;
  role: Localized;
  team: Localized;
  summary: Localized;
  githubUrl?: string;
  accentHex: string;
  accentLabel: Localized;
  metrics: ProjectMetric[];
  highlights: Localized<string[]>;
  stack: string[];
  architecture: ArchitectureLayer[];
  challenges: EngineeringChallenge[];
  modules: Localized<string[]>;
}

export interface ExperienceDeliverable {
  label: Localized;
  detail: Localized;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: Localized;
  period: string;
  location: string;
  badge: Localized;
  scope?: Localized<string[]>;
  summary: Localized;
  deliverables?: ExperienceDeliverable[];
  highlights: Localized<string[]>;
  stack: string[];
}

export interface SkillGroup {
  id: string;
  icon: 'mobile' | 'state' | 'ui' | 'push' | 'backend' | 'release';
  title: Localized;
  subtitle: Localized;
  skills: string[];
}

export const PROFILE = {
  name: 'Nguyễn Vũ Đăng Hải',
  handle: 'haevynx',
  email: 'haevynx.dev@gmail.com',
  phone: '0398 289 916',
  phoneHref: '+84398289916',
  location: {
    vi: 'Thanh Liệt, Hà Nội, Việt Nam',
    en: 'Thanh Liet, Hanoi, Vietnam',
  } satisfies Localized,
  githubUrl: 'https://github.com/haevynx',
  githubDisplay: 'github.com/haevynx',
  role: {
    vi: 'Mobile & Full-Stack Engineer',
    en: 'Mobile & Full-Stack Engineer',
  } satisfies Localized,
  availability: {
    vi: 'Sẵn sàng cho cơ hội Mobile / Full-Stack',
    en: 'Open to Mobile & Full-Stack roles',
  } satisfies Localized,
  heroHeadline: {
    vi: 'Xây dựng ứng dụng di động mượt mà & hệ thống thực chiến sẵn sàng production.',
    en: 'Crafting fluid mobile apps & production-grade full-stack systems.',
  } satisfies Localized,
  heroSubhead: {
    vi: 'Gần 2 năm kinh nghiệm React Native thực tế — bao gồm hơn 1 năm phát triển ứng dụng iOS & Android cho ngành bảo hiểm — cùng tư duy làm chủ trọn vẹn từ Mobile UI chuẩn Apple HIG, Flutter đến Backend NestJS, FastAPI & PostgreSQL.',
    en: 'Nearly 2 years of hands-on React Native experience — including 1+ year shipping production iOS & Android insurance apps — paired with end-to-end ownership across Apple-grade Mobile UI, Flutter, NestJS, FastAPI & PostgreSQL.',
  } satisfies Localized,
  stats: [
    {
      value: '2+',
      label: { vi: 'Năm kinh nghiệm Mobile', en: 'Years Mobile Experience' },
    },
    {
      value: '23+',
      label: { vi: 'Màn hình Mobile chuẩn HIG', en: 'HIG-Grade Mobile Screens' },
    },
    {
      value: '61/61',
      label: { vi: 'API Unit Tests Pass (Bookly)', en: 'Passing API Tests (Bookly)' },
    },
    {
      value: '3.4/4.0',
      label: { vi: 'GPA Lập trình Mobile', en: 'Mobile Programming GPA' },
    },
  ],
};

export const UI_COPY = {
  nav: {
    about: { vi: 'Tổng quan', en: 'Overview' },
    projects: { vi: 'Dự án', en: 'Projects' },
    experience: { vi: 'Kinh nghiệm', en: 'Experience' },
    skills: { vi: 'Kỹ năng', en: 'Skills' },
    contact: { vi: 'Liên hệ', en: 'Contact' },
  },
  hero: {
    ctaPrimary: { vi: 'Khám phá dự án nổi bật', en: 'Explore Flagship Work' },
    ctaSecondary: { vi: 'Kết nối & Trao đổi', en: 'Get in Touch' },
    copyEmail: { vi: 'Sao chép Email', en: 'Copy Email' },
    copied: { vi: 'Đã sao chép!', en: 'Copied!' },
    previewHint: {
      vi: 'Tương tác trực tiếp giao diện mẫu từ 2 dự án flagship',
      en: 'Interactive live UI preview from two flagship products',
    },
  },
  capabilities: {
    eyebrow: { vi: 'NĂNG LỰC CỐT LÕI', en: 'CORE ENGINEERING' },
    title: {
      vi: 'Không chỉ dựng giao diện — làm chủ toàn bộ vòng đời sản phẩm.',
      en: 'Beyond screens — end-to-end product engineering.',
    },
    subtitle: {
      vi: 'Kết hợp trải nghiệm người dùng tinh tế trên iOS & Android với kiến trúc backend an toàn đồng thời, tối ưu hiệu năng và quy trình release chuyên nghiệp.',
      en: 'Combining tactile iOS & Android craftsmanship with concurrency-safe backends, performance engineering, and disciplined multi-client releases.',
    },
    cards: [
      {
        id: 'mobile',
        eyebrow: { vi: '01 / MOBILE CRAFT', en: '01 / MOBILE CRAFT' },
        title: {
          vi: 'React Native 0.88 & Flutter chuẩn Apple HIG',
          en: 'React Native 0.88 & Flutter · Apple HIG',
        },
        description: {
          vi: 'Thiết kế hệ thống component tái sử dụng đa dự án, animation 60/120fps với Reanimated v4, Liquid Glass iOS 26, bản đồ offline vector MapLibre GL và quản trị state bằng Redux Toolkit, Zustand, Riverpod.',
          en: 'Reusable multi-client component systems, 60/120fps Reanimated v4 & iOS 26 Liquid Glass motion, MapLibre GL true-offline vector maps, and rock-solid state via Redux Toolkit, Zustand & Riverpod.',
        },
        tags: ['React Native', 'Flutter', 'TypeScript', 'Reanimated v4', 'Liquid Glass'],
      },
      {
        id: 'production',
        eyebrow: { vi: '02 / PRODUCTION SCALE', en: '02 / PRODUCTION SCALE' },
        title: {
          vi: 'Vận hành ứng dụng doanh nghiệp đa khách hàng',
          en: 'Multi-Client Enterprise Operations',
        },
        description: {
          vi: 'Kinh nghiệm thực chiến với quy trình bồi thường bảo hiểm, thông báo đẩy FCM + Notifee, gọi thoại VoIP Stringee, theo dõi crash Sentry, tối ưu FlatList và phát hành App Store, Google Play, CodePush OTA.',
          en: 'Battle-tested in insurance claim workflows, FCM + Notifee push notifications, Stringee VoIP calling, Sentry crash diagnostics, FlatList tuning, and App Store, Google Play & CodePush OTA delivery.',
        },
        tags: ['FCM + Notifee', 'Stringee VoIP', 'Sentry', 'CodePush OTA', 'Multi-Env'],
      },
      {
        id: 'backend',
        eyebrow: { vi: '03 / FULL-STACK ARCHITECTURE', en: '03 / FULL-STACK ARCHITECTURE' },
        title: {
          vi: 'Backend an toàn đồng thời & AI/Geo Pipelines',
          en: 'Concurrency-Safe Backends & AI/Geo Systems',
        },
        description: {
          vi: 'Xây dựng Monorepo chuẩn production với NestJS + Prisma + PostgreSQL Exclusion Constraint chống double-booking, FastAPI + PostGIS + Redis/ARQ + Gemini AI, bảo mật Argon2id/JWT Rotation và Docker CI/CD.',
          en: 'Production monorepos built on NestJS + Prisma + PostgreSQL Exclusion Constraints against double-booking, FastAPI + PostGIS + Redis/ARQ + Gemini AI, Argon2id/JWT rotation & Docker CI/CD.',
        },
        tags: ['NestJS', 'FastAPI', 'PostgreSQL / PostGIS', 'Prisma', 'Docker CI/CD'],
      },
      {
        id: 'perf',
        eyebrow: { vi: '04 / DESIGN SYSTEMS & QUALITY', en: '04 / DESIGN SYSTEMS & QUALITY' },
        title: {
          vi: 'Đồng bộ Design Tokens, Web Admin & Automated Testing',
          en: 'Shared Design Tokens, Web Admin & Automated Testing',
        },
        description: {
          vi: 'Tách gói @design-tokens & @shared-types dùng chung giữa Mobile, Web Admin (React 19 + Vite) và API; đảm bảo WCAG AA Light/Dark mode, TypeScript strict 100%, unit & E2E concurrency test tự động.',
          en: 'Shared @design-tokens & @shared-types across Mobile, Web Admin (React 19 + Vite) and API; WCAG AA Light/Dark parity, strict TypeScript, and automated unit & E2E concurrency test suites.',
        },
        tags: ['Design Tokens', 'React 19 + Vite', 'WCAG AA', 'Jest / Pytest', 'GitHub Actions'],
      },
    ],
  },
  projects: {
    eyebrow: { vi: 'DỰ ÁN TIÊU BIỂU', en: 'SELECTED WORK' },
    title: {
      vi: 'Sản phẩm thực tế & Kiến trúc hệ thống',
      en: 'Real-World Products & System Architecture',
    },
    subtitle: {
      vi: 'Từ hai dự án Monorepo flagship Bookly & Roamly đến các ứng dụng Mobile đã triển khai cùng đội ngũ và cá nhân.',
      en: 'From two full-stack flagship monorepos — Bookly & Roamly — to production-minded React Native apps built across teams and solo.',
    },
    filters: {
      all: { vi: 'Tất cả (4)', en: 'All (4)' },
      fullstack: { vi: 'Full-Stack Monorepo', en: 'Full-Stack Monorepo' },
      'react-native': { vi: 'React Native', en: 'React Native' },
      flutter: { vi: 'Flutter & AI', en: 'Flutter & AI' },
    },
    flagshipBadge: { vi: 'FLAGSHIP CASE STUDY', en: 'FLAGSHIP CASE STUDY' },
    deepDiveBtn: { vi: 'Xem kiến trúc & chi tiết', en: 'Architecture & Deep Dive' },
    sourceBtn: { vi: 'Mã nguồn GitHub', en: 'GitHub Source' },
    privateRepo: { vi: 'Private / Local Monorepo', en: 'Private / Local Monorepo' },
    otherTitle: { vi: 'Các dự án Mobile & Full-Stack khác', en: 'Additional Mobile & Full-Stack Projects' },
    modal: {
      architectureTitle: { vi: 'Kiến trúc hệ thống', en: 'System Architecture' },
      challengesTitle: { vi: 'Bài toán kỹ thuật & Giải pháp', en: 'Engineering Challenges & Solutions' },
      problemLabel: { vi: 'Thách thức', en: 'Challenge' },
      solutionLabel: { vi: 'Giải pháp', en: 'Solution' },
      modulesTitle: { vi: 'Phân hệ & Tính năng chính', en: 'Core Modules & Features' },
      close: { vi: 'Đóng chi tiết', en: 'Close' },
    },
  },
  experience: {
    eyebrow: { vi: 'KINH NGHIỆM & HỌC VẤN', en: 'EXPERIENCE & EDUCATION' },
    title: {
      vi: 'Hành trình phát triển phần mềm thực chiến',
      en: 'Hands-on production engineering journey',
    },
    educationTitle: { vi: 'Học vấn', en: 'Education' },
    school: 'FPT Polytechnic College',
    major: { vi: 'Chuyên ngành Lập trình Mobile', en: 'Mobile Programming' },
    eduPeriod: '11/2021 – 05/2025',
    gpa: 'GPA 3.4 / 4.0',
    eduNote: {
      vi: 'Nền tảng vững chắc về phát triển ứng dụng di động đa nền tảng, kiến trúc RESTful API, cơ sở dữ liệu và quy trình phát triển phần mềm Agile/Scrum.',
      en: 'Strong foundation in cross-platform mobile development, RESTful API design, databases, and Agile/Scrum software delivery.',
    },
  },
  skills: {
    eyebrow: { vi: 'HỆ SINH THÁI CÔNG NGHỆ', en: 'TECHNICAL MATRIX' },
    title: {
      vi: 'Bộ công cụ hoàn chỉnh từ thiết bị di động đến hạ tầng máy chủ',
      en: 'Full-spectrum toolkit from mobile UI to server infrastructure',
    },
  },
  contact: {
    eyebrow: { vi: 'LIÊN HỆ & HỢP TÁC', en: 'LET’S WORK TOGETHER' },
    title: {
      vi: 'Sẵn sàng đồng hành xây dựng sản phẩm di động chất lượng cao.',
      en: 'Ready to help ship your next high-craft mobile product.',
    },
    subtitle: {
      vi: 'Tìm kiếm vị trí Mobile Developer (React Native / Flutter) hoặc Full-Stack Mobile Engineer để làm chủ tính năng end-to-end và cùng đội ngũ tạo ra giá trị thực tế.',
      en: 'Looking for a Mobile Developer (React Native / Flutter) or Full-Stack Mobile Engineer role to take end-to-end feature ownership alongside experienced engineers.',
    },
    formTitle: { vi: 'Gửi tin nhắn nhanh', en: 'Quick Message' },
    nameLabel: { vi: 'Tên của bạn', en: 'Your Name' },
    namePlaceholder: { vi: 'Nguyễn Văn A / Recruiter', en: 'Jane Doe / Engineering Manager' },
    emailLabel: { vi: 'Email liên hệ', en: 'Your Email' },
    emailPlaceholder: { vi: 'you@company.com', en: 'you@company.com' },
    msgLabel: { vi: 'Nội dung trao đổi', en: 'Message' },
    msgPlaceholder: {
      vi: 'Chia sẻ về vị trí, dự án hoặc thời gian phù hợp để trao đổi...',
      en: 'Tell me about the role, project, or a good time to chat...',
    },
    sendEmailBtn: { vi: 'Mở ứng dụng Email để gửi', en: 'Send via Email App' },
    copySummaryBtn: { vi: 'Sao chép thông tin liên hệ', en: 'Copy Contact Info' },
    footerNote: {
      vi: 'Thiết kế & phát triển bởi Nguyễn Vũ Đăng Hải · React 19, TypeScript & Tailwind CSS v4.',
      en: 'Designed & engineered by Nguyen Vu Dang Hai · React 19, TypeScript & Tailwind CSS v4.',
    },
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'bookly',
    featured: true,
    category: ['fullstack', 'react-native'],
    name: 'Bookly',
    tagline: {
      vi: 'Nền tảng đặt lịch & vận hành Barber Shop / Hair Salon chuẩn thương mại',
      en: 'Commercial Barber Shop & Hair Salon Booking & Operations Platform',
    },
    period: '2025 – 2026',
    role: {
      vi: 'Lead Full-Stack & Mobile Engineer (Monorepo)',
      en: 'Lead Full-Stack & Mobile Engineer (Monorepo)',
    },
    team: {
      vi: 'Dự án cá nhân Full-Stack',
      en: 'Solo Full-Stack Project',
    },
    summary: {
      vi: 'Hệ thống đặt lịch và quản lý cửa hàng cho Barber Shop & Hair Salon gồm app khách hàng React Native (23 màn hình), trang quản trị Web Admin (13 phân hệ) và backend NestJS + PostgreSQL 16 dùng chung design tokens và shared types.',
      en: 'Booking and operations monorepo uniting a 23-screen React Native customer app, a 13-module React Web Admin console, and a NestJS + PostgreSQL 16 backend sharing design tokens and API types.',
    },
    githubUrl: 'https://github.com/haevynx/bookly',
    accentHex: '#DC724E',
    accentLabel: {
      vi: 'Warm Terracotta · Editorial Restraint',
      en: 'Warm Terracotta · Editorial Restraint',
    },
    metrics: [
      { value: '23', label: { vi: 'Màn hình Mobile', en: 'Mobile Screens' } },
      { value: '13', label: { vi: 'Phân hệ Web Admin', en: 'Admin Modules' } },
      { value: '19', label: { vi: 'Bảng PostgreSQL', en: 'PostgreSQL Tables' } },
      { value: '61/61', label: { vi: 'API Unit Tests Pass', en: 'API Tests Passing' } },
    ],
    highlights: {
      vi: [
        'Phòng thủ double-booking 3 lớp: Idempotency-Key + pg_advisory_xact_lock + PostgreSQL Exclusion Constraint (23P01) đã kiểm chứng bằng E2E concurrency tests.',
        'Mobile App Bare React Native 0.88 với 23 màn hình chuẩn Apple SwiftUI / iOS 26 Liquid Glass, Reanimated v4, Keychain storage & Single-Flight Refresh Token.',
        'Web Admin thương mại 13 phân hệ: Dashboard KPI + Biểu đồ Spline & Heatmap 7×4, Lịch thợ / Kanban / POS + Tip + In biên lai, QR Check-in, CRM, Loyalty, Waitlist & Chat 1-1.',
        'Bảo mật Argon2id, Refresh Token Rotation + Reuse Detection, giá dịch vụ 3 tầng (staff → branch → base), Resend Email, S3/R2 SigV4 Storage & Multi-stage Docker + GitHub Actions CI.',
      ],
      en: [
        '3-layer double-booking defense: Idempotency-Key + pg_advisory_xact_lock + PostgreSQL Exclusion Constraint (23P01), verified by automated E2E concurrency tests.',
        '23-screen Bare React Native 0.88 customer app with iOS 26 Liquid Glass, Reanimated v4, Keychain credential vault & Single-Flight JWT refresh.',
        '13-module commercial Web Admin: KPI Spline & 7×4 Heatmap analytics, Calendar/Kanban/POS checkout + tips + receipt print, QR Check-in, CRM, Loyalty stamps, Waitlist & 1-on-1 Chat.',
        'Argon2id hashing, Refresh Token Rotation with Reuse Detection, 3-tier pricing (staff → branch → base), Resend OTP mail, AWS SigV4 S3/R2 storage & Docker/Nginx + GitHub Actions CI.',
      ],
    },
    stack: [
      'React Native 0.88',
      'TypeScript',
      'NestJS 11',
      'PostgreSQL 16',
      'Prisma',
      'React 19 + Vite',
      'TanStack Query',
      'Zustand',
      'Reanimated v4',
      'Liquid Glass',
      'Docker & Nginx',
      'GitHub Actions',
    ],
    architecture: [
      {
        name: 'apps/mobile',
        tech: 'Bare RN 0.88 · Reanimated v4 · TanStack Query · Keychain',
        detail: {
          vi: '23 màn hình khách hàng: Discovery theo GPS Haversine, quy trình đặt lịch 5 bước, QR Check-in SVG, Loyalty tích tem, thông báo & Chat trực tiếp với tiệm.',
          en: '23 customer screens: GPS Haversine discovery, 5-step booking flow, ISO SVG QR Check-in, Loyalty stamp cards, real-time notifications & in-app chat.',
        },
      },
      {
        name: 'apps/admin',
        tech: 'React 19 · Vite 6 · HeroUI v3 · Recharts · Framer Motion',
        detail: {
          vi: '13 phân hệ vận hành lazy-loaded (4.7–37.2 kB/chunk): Dashboard doanh thu & hoa hồng thợ, POS thu ngân, quản lý chi nhánh/dịch vụ 3 tầng, voucher & phân quyền RBAC.',
          en: '13 lazy-loaded operational modules (4.7–37.2 kB/chunk): revenue & staff commission dashboard, POS terminal, 3-tier branch/service pricing, vouchers & RBAC.',
        },
      },
      {
        name: 'apps/api',
        tech: 'NestJS 11 · Prisma 6 · PostgreSQL 16 (btree_gist) · EventEmitter2',
        detail: {
          vi: 'Modular Monolith với Global Guards 2 tầng, Domain Events (notifications, waitlist auto-notify, reminder scheduler 2h), Resend mail & S3/R2 SigV4 upload.',
          en: 'Modular Monolith with 2-tier global guards, Domain Events (notifications, waitlist auto-alerts, 2h reminder scheduler), Resend mail & SigV4 S3/R2 storage.',
        },
      },
      {
        name: 'packages/*',
        tech: '@bookly/design-tokens · @bookly/shared-types',
        detail: {
          vi: 'Nguồn chân lý duy nhất cho hệ màu WCAG AA Light/Dark, typography, enums & DTO contracts dùng chung giữa Mobile, Web Admin và Backend.',
          en: 'Single source of truth for WCAG AA Light/Dark color scales, typography tokens, enums & API contracts shared across Mobile, Admin and API.',
        },
      },
    ],
    challenges: [
      {
        title: {
          vi: 'Chống đặt trùng lịch (Double Booking) ở mức đồng thời cao',
          en: 'Preventing Double Bookings Under High Concurrency',
        },
        problem: {
          vi: 'Khi hai khách hàng cùng chọn một khung giờ của cùng một thợ tại cùng thời điểm, kiểm tra bằng truy vấn đọc thông thường dễ xảy ra race condition.',
          en: 'Concurrent requests targeting the same stylist and time slot easily slip past naive SELECT-before-INSERT checks.',
        },
        solution: {
          vi: 'Kết hợp 3 tầng bảo vệ: Idempotency-Key chống gửi lặp từ mobile, pg_advisory_xact_lock khóa giao dịch theo thợ/ngày, và PostgreSQL Exclusion Constraint (btree_gist, mã lỗi 23P01) đảm bảo bất biến ngay tầng cơ sở dữ liệu.',
          en: 'Implemented 3-layer protection: mobile Idempotency-Key replay guard, per-staff pg_advisory_xact_lock transaction locks, and a PostgreSQL btree_gist Exclusion Constraint (23P01) enforcing uniqueness at the DB level.',
        },
      },
      {
        title: {
          vi: 'Single-Flight Token Refresh & Phát hiện tái sử dụng Token',
          en: 'Single-Flight Token Refresh & Reuse Detection',
        },
        problem: {
          vi: 'Nhiều API request song song hết hạn cùng lúc trên Mobile/Admin sẽ kích hoạt hàng loạt lệnh refresh gây thu hồi phiên sai.',
          en: 'Parallel requests hitting 401 simultaneously trigger racing token refreshes, accidentally tripping token rotation security.',
        },
        solution: {
          vi: 'Xây dựng hàng đợi Single-Flight Refresh trên cả Mobile & Admin kết hợp lưu token trong iOS Keychain/Android Keystore, phía server dùng Argon2id + Refresh Token Rotation có Reuse Detection.',
          en: 'Engineered a Single-Flight refresh interceptor across Mobile & Admin backed by Keychain storage, paired with server-side Argon2id hashing and Refresh Token Rotation with Reuse Detection.',
        },
      },
    ],
    modules: {
      vi: [
        'Discovery & GPS Haversine Sort',
        'Booking Engine 5 bước + 409 UX',
        'QR Check-in & Camera Scanner',
        'POS Checkout + Tip + In biên lai',
        'Loyalty Stamp Cards & Vouchers',
        'Waitlist tự động & Reminder 2h',
        'Analytics Spline + Heatmap 7×4',
        'Chat 1-1 & Verified Reviews',
      ],
      en: [
        'Discovery & GPS Haversine Sort',
        '5-Step Booking + 409 Conflict UX',
        'QR Check-in & Camera Scanner',
        'POS Checkout + Tips + Receipts',
        'Loyalty Stamp Cards & Vouchers',
        'Auto-Waitlist & 2h Reminders',
        'Spline Analytics & 7×4 Heatmap',
        '1-on-1 Chat & Verified Reviews',
      ],
    },
  },
  {
    id: 'roamly',
    featured: true,
    category: ['fullstack', 'flutter'],
    name: 'Roamly',
    tagline: {
      vi: 'Trợ lý lập kế hoạch du lịch AI với bản đồ Vector Offline hoàn toàn',
      en: 'Apple Liquid Glass AI Travel Planner & True Offline Vector Maps',
    },
    period: '2026',
    role: {
      vi: 'Full-Stack Mobile & AI/Geo Engineer',
      en: 'Full-Stack Mobile & AI/Geo Engineer',
    },
    team: {
      vi: 'Dự án cá nhân Monorepo (Flutter + FastAPI)',
      en: 'Solo Full-Stack Monorepo (Flutter + FastAPI)',
    },
    summary: {
      vi: 'Ứng dụng lập lịch trình du lịch AI trên Flutter kết nối backend FastAPI, PostgreSQL/PostGIS và Redis/ARQ. Tích hợp Gemini & OpenAI để gợi ý lịch trình nhiều ngày, tối ưu thứ tự di chuyển theo tọa độ thật và tải sẵn bản đồ vector MapLibre GL + PMTiles để dùng khi không có mạng.',
      en: 'Flutter travel planner backed by FastAPI, PostgreSQL/PostGIS, Redis/ARQ and MinIO/R2. Uses Gemini & OpenAI for multi-day itinerary generation, geospatial route optimization, and downloadable offline vector maps via MapLibre GL + PMTiles.',
    },
    githubUrl: 'https://github.com/haevynx/roamly',
    accentHex: '#DCF95C',
    accentLabel: {
      vi: 'Obsidian & Neon Lime · Liquid Glass',
      en: 'Obsidian & Neon Lime · Liquid Glass',
    },
    metrics: [
      { value: '40+', label: { vi: 'FastAPI Endpoints', en: 'FastAPI Endpoints' } },
      { value: '100%', label: { vi: 'Offline Vector Maps', en: 'True Offline Maps' } },
      { value: '3 Flavors', label: { vi: 'Dev / Staging / Prod', en: 'Dev / Staging / Prod' } },
      { value: 'AI + Geo', label: { vi: 'Gemini + PostGIS', en: 'Gemini + PostGIS' } },
    ],
    highlights: {
      vi: [
        'Bản đồ Vector Offline thực thụ với MapLibre GL + pipeline build gói PMTiles theo thành phố, giúp người dùng tra cứu và điều hướng khi không có mạng quốc tế.',
        'AI Travel Engine dùng Google Gemini & OpenAI: tạo lịch trình đa ngày, AI Trip Chat chỉnh sửa trực tiếp, gợi ý danh sách hành lý tự động và AI trích xuất thông tin vé/khách sạn.',
        'Tối ưu hóa lộ trình trong ngày (/optimize-route) & truy vấn địa điểm không gian bằng PostGIS + GeoAlchemy2, kết hợp thời tiết thực tế và tỷ giá đa tiền tệ.',
        'Hoàn thiện trải nghiệm sản phẩm: Sign in with Apple/Google, OTP Auth, RevenueCat Subscription Webhooks, SQFlite offline cache, i18n & Sentry giám sát lỗi.',
      ],
      en: [
        'True Offline Vector Maps powered by MapLibre GL and custom PMTiles city pack pipelines — smooth panning & discovery with zero roaming data.',
        'Multi-provider AI Engine (Google Gemini & OpenAI): multi-day itinerary generation, contextual Trip AI Chat, smart packing list generator, and AI booking confirmation parser.',
        'Geospatial day route optimization (/optimize-route) and PostGIS + GeoAlchemy2 spatial queries alongside live weather forecasts and multi-currency exchange rates.',
        'Production polish: Apple/Google OAuth + OTP auth, RevenueCat subscription webhooks, SQFlite offline caching, full i18n localization, and Sentry observability.',
      ],
    },
    stack: [
      'Flutter 3',
      'Dart 3',
      'Riverpod',
      'GoRouter',
      'MapLibre GL',
      'PMTiles',
      'FastAPI',
      'PostgreSQL / PostGIS',
      'Redis & ARQ',
      'Google Gemini',
      'RevenueCat',
      'Docker',
    ],
    architecture: [
      {
        name: 'apps/mobile (Flutter)',
        tech: 'Riverpod · GoRouter · MapLibre GL · SQFlite · Flutter Animate',
        detail: {
          vi: 'Giao diện Liquid Glass hỗ trợ Light Porcelain & Dark OLED, 3 flavor (dev/staging/prod), đa ngôn ngữ (l10n), xác thực Apple/Google và lưu trữ cục bộ ngoại tuyến.',
          en: 'Apple Liquid Glass UI across Light Porcelain & Dark OLED modes, 3 build flavors (dev/staging/prod), full l10n, Apple/Google sign-in & SQFlite offline cache.',
        },
      },
      {
        name: 'apps/api (FastAPI)',
        tech: 'Python 3.12 · SQLAlchemy 2.0 Async · GeoAlchemy2 · Alembic',
        detail: {
          vi: 'Hơn 40 endpoint bất đồng bộ chia theo domain: Auth/OTP, Trips & AI Chat, Route Optimization, Trip Hub (Expenses, Packing, Bookings, Currency), Weather, Offline Map Packs & RevenueCat.',
          en: '40+ async endpoints spanning Auth/OTP, Trips & AI Chat, Route Optimization, Trip Hub (Expenses, Packing, Bookings, Currency), Weather, Offline Map Packs & RevenueCat.',
        },
      },
      {
        name: 'infra & scripts',
        tech: 'PostGIS · Redis + ARQ Workers · MinIO / Cloudflare R2 · PMTiles',
        detail: {
          vi: 'Pipeline xử lý dữ liệu địa điểm Việt Nam & đóng gói bản đồ PMTiles lưu trên R2/MinIO, hàng đợi tác vụ nền ARQ và GitHub Actions CI lọc theo path.',
          en: 'Vietnam place seeding & PMTiles offline city map pack builder hosted on R2/MinIO, ARQ background job workers, and path-filtered GitHub Actions CI.',
        },
      },
    ],
    challenges: [
      {
        title: {
          vi: 'Bản đồ Offline dung lượng nhẹ nhưng mượt ở mức Vector',
          en: 'Lightweight Yet Smooth True Offline Vector Maps',
        },
        problem: {
          vi: 'Khách du lịch thường mất kết nối 4G/5G khi di chuyển nước ngoài hoặc vùng núi, nhưng tải ảnh raster tile truyền thống rất nặng và mờ khi phóng to.',
          en: 'Travelers frequently lose connectivity abroad or in remote areas, while legacy raster tiles consume huge storage and blur on zoom.',
        },
        solution: {
          vi: 'Xây dựng pipeline đóng gói bản đồ thành các file PMTiles nén theo từng thành phố lưu trên R2/MinIO và cung cấp API tải gói bản đồ (/offline-maps/packs) kết hợp render trực tiếp bằng MapLibre GL.',
          en: 'Built a city-scoped PMTiles packaging pipeline served from R2/MinIO via /offline-maps/packs and rendered natively on-device with MapLibre GL vector styles.',
        },
      },
      {
        title: {
          vi: 'Kết hợp AI sinh lịch trình với tính chính xác địa lý',
          en: 'Grounding AI Itineraries in Real Geospatial Coordinates',
        },
        problem: {
          vi: 'LLM thuần túy dễ sắp xếp thứ tự điểm đến thiếu logic địa lý gây tốn thời gian di chuyển ngược đường.',
          en: 'Pure LLM itineraries often bounce users back and forth across a city with inefficient travel order.',
        },
        solution: {
          vi: 'Lưu tọa độ chuẩn trong PostGIS/GeoAlchemy2 và xây dựng thuật toán tối ưu thứ tự hoạt động trong ngày (/days/{day}/optimize-route) giúp gom cụm và rút ngắn quãng đường di chuyển.',
          en: 'Stored verified coordinates in PostGIS/GeoAlchemy2 and built a per-day route optimizer (/days/{day}/optimize-route) to reorder stops into geographically coherent routes.',
        },
      },
    ],
    modules: {
      vi: [
        'AI Trip Wizard & Itinerary Generator',
        'Contextual Trip AI Chat',
        'True Offline Vector Maps (PMTiles)',
        'PostGIS Route Optimizer',
        'Multi-Currency Expense Tracker',
        'AI Packing List & Booking Parser',
        'Live Weather & Shareable Trips',
        'Apple/Google Auth & RevenueCat',
      ],
      en: [
        'AI Trip Wizard & Itinerary Generator',
        'Contextual Trip AI Chat',
        'True Offline Vector Maps (PMTiles)',
        'PostGIS Route Optimizer',
        'Multi-Currency Expense Tracker',
        'AI Packing List & Booking Parser',
        'Live Weather & Shareable Trips',
        'Apple/Google Auth & RevenueCat',
      ],
    },
  },
  {
    id: 'sellsmart',
    featured: false,
    category: ['fullstack', 'react-native'],
    name: 'SellSmart',
    tagline: {
      vi: 'Nền tảng quản lý bán hàng & tồn kho đa nền tảng',
      en: 'Sales & Inventory Management Mobile Platform',
    },
    period: '11/2024 – 05/2025',
    role: {
      vi: 'Full-Stack Mobile Developer',
      en: 'Full-Stack Mobile Developer',
    },
    team: {
      vi: 'Đội ngũ 6 thành viên',
      en: 'Team of 6 Engineers',
    },
    summary: {
      vi: 'Thiết lập kiến trúc điều hướng đa tầng (Native Stack, Bottom & Top Tabs), HTTP client tự động refresh token, MobX-State-Tree auth store, bộ shared components và phát triển hệ thống JWT authentication (access + refresh tokens) cùng User APIs trên Node.js/Express & MongoDB.',
      en: 'Architected multi-level navigation (native stack, bottom & top tabs), an auto-refreshing API client, MobX-State-Tree auth store, shared UI kit, and built JWT access/refresh authentication & user APIs with Node.js/Express and MongoDB.',
    },
    githubUrl: 'https://github.com/haevynx/SellSmart',
    accentHex: '#34D399',
    accentLabel: {
      vi: 'React Native 0.77 · Node.js & MongoDB',
      en: 'React Native 0.77 · Node.js & MongoDB',
    },
    metrics: [
      { value: 'RN 0.77', label: { vi: 'Mobile Foundation', en: 'Mobile Foundation' } },
      { value: 'Team 6', label: { vi: 'Quy mô nhóm', en: 'Team Size' } },
    ],
    highlights: {
      vi: [
        'Thiết lập kiến trúc React Navigation (Native Stack, Bottom Tabs, Top Tabs) và hệ thống shared components (Button, Input, Header, BaseLayout).',
        'Xây dựng API client với apisauce có cơ chế tự động làm mới JWT token và MobX-State-Tree auth store.',
        'Hoàn thiện các màn hình đăng nhập, onboarding, quản lý sản phẩm (tìm kiếm, lọc danh mục) và danh sách đơn hàng.',
        'Phát triển Backend xác thực JWT (access + refresh tokens) và User APIs với Node.js/Express & MongoDB.',
      ],
      en: [
        'Set up React Navigation (native stack, bottom & top tabs) and shared UI primitives (Button, Input, Header, BaseLayout).',
        'Built an apisauce HTTP client with automatic JWT token refresh and a MobX-State-Tree auth store.',
        'Delivered login, onboarding, product management (keyword search, category filters), and order list flows.',
        'Developed JWT authentication (access + refresh tokens) and user REST APIs with Node.js/Express and MongoDB.',
      ],
    },
    stack: [
      'React Native 0.77',
      'TypeScript',
      'MobX-State-Tree',
      'apisauce',
      'Node.js',
      'Express',
      'MongoDB',
      'JWT Auth',
    ],
    architecture: [
      {
        name: 'Mobile Client',
        tech: 'React Native 0.77 · TypeScript · MobX-State-Tree · apisauce',
        detail: {
          vi: 'Kiến trúc điều hướng phân tầng, Auth Store quản lý phiên bền vững, auto-refresh interceptor và bộ UI components dùng chung cho cả nhóm 6 người.',
          en: 'Layered navigation architecture, persistent MST auth store, auto-refresh API client, and shared UI kit used across the 6-member team.',
        },
      },
      {
        name: 'REST Backend',
        tech: 'Node.js · Express · MongoDB · JWT (Access + Refresh)',
        detail: {
          vi: 'Cung cấp xác thực bảo mật 2 token, quản lý tài khoản người dùng, sản phẩm và đơn hàng theo chuẩn RESTful.',
          en: 'Provides dual-token JWT authentication alongside RESTful user, product, and order endpoints.',
        },
      },
    ],
    challenges: [
      {
        title: {
          vi: 'Chuẩn hóa nền tảng UI & State cho nhóm 6 thành viên',
          en: 'Standardizing UI & Auth Architecture Across a 6-Person Team',
        },
        problem: {
          vi: 'Nhiều lập trình viên làm song song dễ phát sinh code lặp, giao diện lệch chuẩn và xung đột xử lý token hết hạn.',
          en: 'Parallel feature development across 6 teammates risked inconsistent styling and duplicated token error handling.',
        },
        solution: {
          vi: 'Đóng gói sẵn BaseLayout, Button, Input, Header và tập trung toàn bộ cơ chế refresh token vào một apisauce client + MST Auth Store duy nhất.',
          en: 'Built shared BaseLayout, Button, Input & Header primitives and centralized token renewal inside a single apisauce client + MST auth store.',
        },
      },
    ],
    modules: {
      vi: [
        'Onboarding & JWT Login',
        'Auto Token Refresh Interceptor',
        'Quản lý sản phẩm & lọc danh mục',
        'Danh sách đơn hàng',
        'Shared UI Component Kit',
        'Node.js/Express User APIs',
      ],
      en: [
        'Onboarding & JWT Login',
        'Auto Token Refresh Interceptor',
        'Product Catalog & Category Filters',
        'Order Management List',
        'Shared UI Component Kit',
        'Node.js/Express User APIs',
      ],
    },
  },
  {
    id: 'healthmate',
    featured: false,
    category: ['react-native'],
    name: 'Health Mate',
    tagline: {
      vi: 'Ứng dụng theo dõi sức khỏe, giấc ngủ & thiền định cá nhân',
      en: 'Personal Health, Wellness & Meditation Companion App',
    },
    period: '06/2024 – 08/2024',
    role: {
      vi: 'Mobile Developer (Individual Project)',
      en: 'Mobile Developer (Individual Project)',
    },
    team: {
      vi: 'Dự án cá nhân',
      en: 'Individual Project',
    },
    summary: {
      vi: 'Ứng dụng chăm sóc sức khỏe toàn diện với biểu đồ theo dõi bước chân và giấc ngủ, tổng quan chỉ số BMI & lượng nước uống, trình phát âm thanh thiền/yoga có playlist và danh sách ghi chú tìm kiếm nhanh — đồng bộ thời gian thực qua Firebase Auth & Firestore.',
      en: 'Comprehensive wellness app featuring step & sleep tracking charts, BMI & hydration dashboard, guided meditation/yoga audio player with playlist controls, and searchable personal notes — synced with Firebase Auth, Firestore & Redux Toolkit.',
    },
    githubUrl: 'https://github.com/haevynx/Health-Mate',
    accentHex: '#FB7185',
    accentLabel: {
      vi: 'React Native · Firebase & Track Player',
      en: 'React Native · Firebase & Track Player',
    },
    metrics: [
      { value: 'Realtime', label: { vi: 'Đồng bộ Firestore', en: 'Firestore Sync' } },
      { value: 'Audio', label: { vi: 'Background Playlist', en: 'Background Playlist' } },
    ],
    highlights: {
      vi: [
        'Theo dõi số bước chân và giấc ngủ trực quan bằng biểu đồ, kèm tổng quan chỉ số BMI và mục tiêu uống nước hàng ngày.',
        'Tích hợp trình phát audio thiền/yoga bằng react-native-track-player hỗ trợ danh sách phát mượt mà.',
        'Danh sách ghi chú sức khỏe hỗ trợ tìm kiếm tức thì theo từ khóa.',
        'Xác thực Email/Password với Firebase Auth, lưu trữ đám mây Firestore và quản lý state bằng Redux Toolkit.',
      ],
      en: [
        'Built step & sleep tracking visualizations alongside BMI calculations and daily water-intake overview.',
        'Integrated guided meditation & yoga audio playback with playlist support using react-native-track-player.',
        'Implemented a fast, searchable personal wellness notes module.',
        'Wired Firebase Email/Password authentication, Firestore cloud persistence, and Redux Toolkit state management.',
      ],
    },
    stack: [
      'React Native',
      'TypeScript',
      'Redux Toolkit',
      'Firebase Auth',
      'Cloud Firestore',
      'react-native-track-player',
    ],
    architecture: [
      {
        name: 'Mobile App + Cloud',
        tech: 'React Native · TypeScript · Redux Toolkit · Firebase',
        detail: {
          vi: 'Quản lý state tập trung bằng Redux Toolkit kết nối Firebase Auth & Cloud Firestore, tích hợp native media session qua react-native-track-player.',
          en: 'Centralized Redux Toolkit slices synchronized with Firebase Auth & Cloud Firestore, paired with native audio playback via react-native-track-player.',
        },
      },
    ],
    challenges: [
      {
        title: {
          vi: 'Phát âm thanh thiền định ổn định song song với thao tác ứng dụng',
          en: 'Seamless Background Audio Playback Across Screens',
        },
        problem: {
          vi: 'Người dùng cần nghe bài thiền/yoga liên tục khi chuyển màn hình hoặc khóa máy mà không bị gián đoạn trạng thái playlist.',
          en: 'Users expect meditation/yoga tracks to continue cleanly when navigating screens or locking the phone.',
        },
        solution: {
          vi: 'Tích hợp react-native-track-player với playback service chuẩn native và đồng bộ tiến trình/bài hiện tại qua Redux Toolkit.',
          en: 'Integrated react-native-track-player with a native playback service and synced active track state through Redux Toolkit.',
        },
      },
    ],
    modules: {
      vi: [
        'Biểu đồ bước chân & giấc ngủ',
        'Tổng quan BMI & Lượng nước',
        'Trình phát Audio Thiền / Yoga',
        'Ghi chú cá nhân tìm kiếm nhanh',
        'Firebase Auth & Firestore',
      ],
      en: [
        'Step & Sleep Tracking Charts',
        'BMI & Water-Intake Dashboard',
        'Meditation / Yoga Audio Playlist',
        'Searchable Wellness Notes',
        'Firebase Auth & Firestore Sync',
      ],
    },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'escs',
    company: 'ESCS Technology Solutions JSC',
    role: {
      vi: 'Mobile Developer (React Native)',
      en: 'Mobile Developer (React Native)',
    },
    period: '08/2025 – Present',
    location: 'Hà Nội',
    badge: {
      vi: 'Hiện tại · Multi-Client Production',
      en: 'Current · Multi-Client Production',
    },
    scope: {
      vi: [
        '10+ ứng dụng iOS & Android (Giám định viên & Khách hàng)',
        '30+ màn hình nghiệp vụ bồi thường & bảo lãnh',
        'Giám định hiện trường Offline & Vision Camera',
        'App Store · Google Play (APK/AAB) · OTA',
      ],
      en: [
        '10+ iOS & Android apps (Adjuster & Customer)',
        '30+ claim & hospital guarantee screens',
        'Offline Field Inspection & Vision Camera',
        'App Store · Google Play (APK/AAB) · OTA',
      ],
    },
    summary: {
      vi: 'Phát triển, sửa lỗi và duy trì hệ sinh thái hơn 10 ứng dụng bảo hiểm trên iOS & Android (cả ứng dụng Giám định bồi thường và ứng dụng Khách hàng) triển khai cho nhiều tổng công ty bảo hiểm và đơn vị TPA tại Việt Nam trong mảng xe cơ giới, xe máy, tài sản kỹ thuật và bảo lãnh viện phí.',
      en: 'Developing, maintaining, and shipping fixes across 10+ production iOS & Android insurance apps (adjuster- and customer-facing) deployed for major non-life insurers and TPA partners across motor, motorcycle, property, and hospital guarantee workflows.',
    },
    deliverables: [
      {
        label: {
          vi: 'Nghiệp vụ giám định & bồi thường',
          en: 'Claims & Field Inspection Workflows',
        },
        detail: {
          vi: 'Triển khai và cập nhật các phân hệ lõi: tiếp nhận tổn thất, giám định hiện trường (hỗ trợ cả chế độ Offline), lập báo cáo giám định, chọn phương án sửa chữa (PASC) theo hãng xe & gara, tạm ứng & chi phí giám định, duyệt tờ trình gộp, bảo lãnh viện phí, thống kê hồ sơ tồn và lịch giám định bằng Redux Toolkit + redux-persist.',
          en: 'Built and maintained core claim modules: loss intake, field & offline inspections, inspection reports, repair quotation selection by make/garage, advance & inspection cost tracking, batch approvals, hospital guarantees, backlog analytics, and scheduling with Redux Toolkit + redux-persist.',
        },
      },
      {
        label: {
          vi: 'Camera hiện trường, Media & Tiện ích Native',
          en: 'Field Camera, Media & Native Capabilities',
        },
        detail: {
          vi: 'Xây dựng và tối ưu luồng chụp ảnh/xem video tổn thất với Vision Camera v4, quét tài liệu, nén & đóng dấu watermark ảnh (image-resizer, image-marker), vẽ sơ đồ/ký tay, xem & in PDF, quét mã QR, nhập giọng nói (Voice Input), đọc thông báo (TTS), sinh trắc học và định vị GPS.',
          en: 'Engineered field photo/video capture via Vision Camera v4, document scanning, image compression & watermarking (image-resizer, image-marker), damage drawing, PDF viewing/printing, QR scanning, Voice Input, TTS alerts, biometrics, and GPS geolocation.',
        },
      },
      {
        label: {
          vi: 'Thông báo, VoIP, Hiệu năng & Phát hành',
          en: 'Real-Time SDKs, Performance & Releases',
        },
        detail: {
          vi: 'Tích hợp Push Notifications (FCM + Notifee), gọi thoại trong app (Stringee VoIP SDK) và giám sát crash bằng Sentry; xử lý crash production, giảm re-render (React.memo, useMemo, useCallback), tối ưu FlatList và lưu bộ lọc. Duy trì cấu hình đa khách hàng (DEV/UAT/STAGING/PROD), nâng cấp toolchain (RN 0.81, React 19, Reanimated v4, Android SDK 35), phát hành App Store, Google Play (APK/AAB) và cập nhật OTA (CodePush / Hot Update).',
          en: 'Integrated FCM + Notifee push notifications, Stringee VoIP calling, and Sentry crash diagnostics; resolved production crashes, reduced re-renders (React.memo/useMemo/useCallback), tuned FlatList performance, and persisted filters. Maintained multi-client environments (DEV/UAT/STAGING/PROD), modernized toolchain (RN 0.81, React 19, Reanimated v4, Android SDK 35), and shipped App Store, Google Play (APK/AAB) & OTA updates.',
        },
      },
    ],
    highlights: {
      vi: [
        'Phát triển và bảo trì hệ thống nghiệp vụ bồi thường trên 10+ ứng dụng đa khách hàng iOS & Android.',
        'Làm chủ luồng camera hiện trường, giám định offline, duyệt tờ trình gộp, PASC gara và bảo lãnh viện phí.',
        'Tích hợp FCM + Notifee, Stringee VoIP, Sentry, tối ưu FlatList và phát hành App Store / Google Play / OTA.',
      ],
      en: [
        'Delivered and maintained claim workflows across 10+ multi-client iOS & Android insurance applications.',
        'Owned field camera capture, offline inspection, batch approvals, garage repair plans & hospital guarantees.',
        'Integrated FCM + Notifee, Stringee VoIP, Sentry, tuned FlatList performance & shipped App Store/Play/OTA releases.',
      ],
    },
    stack: [
      'React Native 0.81',
      'TypeScript',
      'Redux Toolkit & Persist',
      'Vision Camera v4',
      'Reanimated v4',
      'FCM + Notifee',
      'Stringee VoIP',
      'Sentry',
      'CodePush / OTA',
      'App Store & Google Play',
    ],
  },
  {
    id: 'apus',
    company: 'APUS Digital Technology Solutions JSC',
    role: {
      vi: 'Intern Mobile Developer',
      en: 'Intern Mobile Developer',
    },
    period: '12/2024 – 05/2025',
    location: 'Hà Nội',
    badge: {
      vi: 'Thực tập · 6 tháng',
      en: 'Internship · 6 Months',
    },
    summary: {
      vi: 'Tham gia phát triển các module quản lý sản phẩm và hồ sơ bảo hiểm với tập dữ liệu lớn, đồng thời chuyển đổi thiết kế Figma sang hệ thống component React Native tái sử dụng trong quy trình Agile Scrum.',
      en: 'Built product and insurance claim management modules over large datasets and converted Figma designs into reusable React Native components inside Agile Scrum sprints.',
    },
    deliverables: [
      {
        label: {
          vi: 'Quản lý dữ liệu & API hiệu năng cao',
          en: 'Data Fetching & Server Pagination',
        },
        detail: {
          vi: 'Xử lý gọi API, caching, trạng thái loading/error và đồng bộ dữ liệu bằng React Query & Axios; áp dụng lazy loading và phân trang phía server cho danh sách hồ sơ bảo hiểm lớn.',
          en: 'Managed API caching, loading/error states, and data sync with React Query & Axios; implemented lazy loading and server-side pagination for large insurance datasets.',
        },
      },
      {
        label: {
          vi: 'Module nghiệp vụ & Thư viện UI',
          en: 'CRUD Modules & Shared Component Kit',
        },
        detail: {
          vi: 'Xây dựng module CRUD sản phẩm/hồ sơ kèm lọc nâng cao, tìm kiếm từ khóa và luồng media (camera, chụp ảnh, upload file). Chuyển đổi Figma sang React Native responsive và đóng gói bộ component dùng chung (Button, TextField, Modal, Notification, Bottom Sheet).',
          en: 'Built product/claim CRUD modules with advanced filtering, keyword search, and camera/file upload flows. Converted Figma specs into responsive React Native UI and reusable primitives (Button, TextField, Modal, Notification, Bottom Sheet).',
        },
      },
    ],
    highlights: {
      vi: [
        'Quản lý API, caching và phân trang server-side bằng React Query & Axios cho tập dữ liệu bảo hiểm lớn.',
        'Phát triển module CRUD hồ sơ, tìm kiếm nâng cao và chụp/tải ảnh hiện trường.',
        'Chuyển đổi Figma sang React Native và xây dựng thư viện UI dùng chung trong Agile Sprint.',
      ],
      en: [
        'Managed API caching and server-side pagination with React Query & Axios over large insurance datasets.',
        'Built claim CRUD modules, advanced filtering, keyword search, and camera/file upload flows.',
        'Converted Figma designs into responsive React Native UI and shared component primitives in Agile sprints.',
      ],
    },
    stack: [
      'React Native',
      'TypeScript',
      'React Query',
      'Axios',
      'Figma-to-RN',
      'Camera & Upload',
      'Agile / Scrum',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'mobile',
    icon: 'mobile',
    title: { vi: 'Mobile Core', en: 'Mobile Core' },
    subtitle: { vi: 'Đa nền tảng iOS & Android', en: 'Cross-platform iOS & Android' },
    skills: [
      'React Native',
      'Flutter & Dart',
      'TypeScript',
      'JavaScript (ES6+)',
      'React Navigation',
      'GoRouter',
      'AsyncStorage',
      'Keychain / Secure Storage',
    ],
  },
  {
    id: 'state',
    icon: 'state',
    title: { vi: 'State & Data Layer', en: 'State & Data Layer' },
    subtitle: { vi: 'Caching, sync & xác thực', en: 'Caching, sync & authentication' },
    skills: [
      'TanStack React Query',
      'Redux Toolkit',
      'Zustand',
      'Riverpod',
      'MobX-State-Tree',
      'Axios / Dio / apisauce',
      'RESTful APIs',
      'JWT & Refresh Rotation',
    ],
  },
  {
    id: 'ui',
    icon: 'ui',
    title: { vi: 'UI, Motion & Maps', en: 'UI, Motion & Maps' },
    subtitle: { vi: 'Thiết kế tinh tế & 60/120fps', en: 'High-craft UI & fluid motion' },
    skills: [
      'Reanimated v4',
      'Gesture Handler',
      'iOS 26 Liquid Glass',
      'NativeWind / Tailwind CSS',
      'Tamagui',
      'React Hook Form + Zod',
      'MapLibre GL / PMTiles',
      'Figma-to-Code',
    ],
  },
  {
    id: 'push',
    icon: 'push',
    title: { vi: 'Push, SDKs & Observability', en: 'Push, SDKs & Observability' },
    subtitle: { vi: 'Tích hợp dịch vụ thực chiến', en: 'Production SDK integrations' },
    skills: [
      'Firebase (FCM, Auth, Firestore)',
      'Notifee',
      'Stringee VoIP SDK',
      'Sentry',
      'RevenueCat',
      'Sign in with Apple / Google',
      'QR Scanner & Voice Input',
    ],
  },
  {
    id: 'backend',
    icon: 'backend',
    title: { vi: 'Backend, Database & Web', en: 'Backend, Database & Web' },
    subtitle: { vi: 'Làm chủ hệ thống Full-Stack', en: 'Full-stack system ownership' },
    skills: [
      'NestJS',
      'FastAPI (Python 3.12)',
      'Node.js & Express',
      'PostgreSQL & PostGIS',
      'Prisma / SQLAlchemy',
      'MongoDB',
      'Redis & ARQ',
      'React 19 + Vite',
    ],
  },
  {
    id: 'release',
    icon: 'release',
    title: { vi: 'Release, Native & Workflow', en: 'Release, Native & Workflow' },
    subtitle: { vi: 'Phát hành & CI/CD chuyên nghiệp', en: 'Delivery & CI/CD discipline' },
    skills: [
      'App Store / TestFlight',
      'Google Play (APK / AAB)',
      'CodePush (OTA)',
      'Xcode & Android Studio',
      'Gradle & Basic Kotlin/Java',
      'Docker & Nginx',
      'GitHub Actions CI',
      'Git, Jira, Postman, Figma',
      'AI Workflow: Cursor & Claude Code',
    ],
  },
];
