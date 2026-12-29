import type { Language } from './translations';

export interface KalaruScreenshot {
  id: 'home' | 'tasks' | 'notes' | 'profile' | 'finance';
  src: string;
  label: Record<Language, string>;
  caption: Record<Language, string>;
}

/**
 * Single place to replace Cloudinary URLs or toggle repo visibility later.
 */
export const KALARU_VERSION = 'v1.0.0';

export const kalaruScreenshots: KalaruScreenshot[] = [
  {
    id: 'home',
    src: 'https://res.cloudinary.com/tvb96ebe/image/upload/v1798552150/home.png',
    label: {
      en: 'Home',
      id: 'Beranda',
    },
    caption: {
      en: "Personal greeting, dual timezone clock, daily motivation, today's planner, and quick actions.",
      id: 'Sapaan personal, jam dua zona waktu, kutipan harian, agenda hari ini, dan aksi cepat.',
    },
  },
  {
    id: 'tasks',
    src: 'https://res.cloudinary.com/tvb96ebe/image/upload/v1798552149/tasks.png',
    label: {
      en: 'Tasks & Planner',
      id: 'Tugas & Planner',
    },
    caption: {
      en: 'Weekly and monthly calendar view with unified agenda filtering across tasks and reminders.',
      id: 'Tampilan kalender mingguan & bulanan dengan filter agenda terpadu untuk tugas dan pengingat.',
    },
  },
  {
    id: 'notes',
    src: 'https://res.cloudinary.com/tvb96ebe/image/upload/v1798552149/notes.png',
    label: {
      en: 'Notes',
      id: 'Catatan',
    },
    caption: {
      en: 'Grouped notes with favorites and an auto-saving editor built for offline-first writing.',
      id: 'Daftar catatan terkelompok dengan fitur favorit dan editor auto-save yang offline-first.',
    },
  },
  {
    id: 'profile',
    src: 'https://res.cloudinary.com/tvb96ebe/image/upload/v1798552149/profile.png',
    label: {
      en: 'Profile',
      id: 'Profil',
    },
    caption: {
      en: 'Local profile customization, avatar selection, and Light / Dark / System theme preferences.',
      id: 'Kustomisasi profil lokal, pemilihan avatar, serta preferensi tema Terang, Gelap, dan Sistem.',
    },
  },
  {
    id: 'finance',
    src: 'https://res.cloudinary.com/tvb96ebe/image/upload/v1798552150/finance.png',
    label: {
      en: 'Finance',
      id: 'Keuangan',
    },
    caption: {
      en: 'SQLite-backed finance overview with spaces, accounts, categories, expense groups, and transactions.',
      id: 'Ringkasan keuangan berbasis SQLite dengan spaces, akun, kategori, grup pengeluaran, dan transaksi.',
    },
  },
];

export const kalaruContent = {
  en: {
    backToProjects: 'Back to Projects',
    featuredBadge: 'Featured Project',
    categoryBadge: 'Mobile App',
    projectType: 'Personal Project',
    statusBadge: `${KALARU_VERSION} — MVP Released`,
    title: 'Kalaru',
    subtitle: 'Personal Productivity & Finance App',
    tagline: 'A mobile application that brings daily tasks, notes, and personal finance management into one integrated experience.',
    viewProject: 'View Project',
    privateRepoLabel: 'Private Repository',
    sections: {
      overview: {
        title: 'Overview',
        p1: 'Kalaru ("Kala & Ruang" — Your time, your space) is an offline-first personal productivity mobile application designed to keep daily planning, quick notes, local reminders, and personal finance inside a calm, cohesive interface.',
        p2: 'Built end-to-end as a personal project using React Native and Expo, Kalaru focuses on clean mobile architecture, local data reliability, and a consistent design system across Light and Dark modes.',
      },
      features: {
        title: 'Key Features',
        subtitle: 'Implemented modules available on the latest main branch.',
        items: [
          {
            id: 'home',
            title: 'Home Dashboard',
            description: "Personal greeting, dual timezone clock, rotating daily motivation, Today's Planner summary, and quick actions.",
          },
          {
            id: 'tasks',
            title: 'Tasks & Planner',
            description: 'Weekly and monthly calendar navigation with unified task and reminder filtering (All, Tasks, Reminders), plus local notifications.',
          },
          {
            id: 'notes',
            title: 'Notes',
            description: 'Grouped notes list with favorite pinning and an editor featuring auto-save and resilient error handling.',
          },
          {
            id: 'profile',
            title: 'Profile & Customization',
            description: 'Local profile name and avatar management alongside Light, Dark, and System theme switching.',
          },
          {
            id: 'finance',
            title: 'Finance',
            description: 'Local-first personal finance module built on SQLite with finance spaces, accounts, categories, expense groups, and transaction entry.',
          },
        ],
      },
      preview: {
        title: 'App Preview',
        subtitle: 'Actual screenshots captured from the latest main branch.',
      },
      techStack: {
        title: 'Tech Stack',
        items: [
          { name: 'React Native', detail: '0.88.2 · Cross-platform mobile UI' },
          { name: 'Expo', detail: 'SDK 58 · Expo Router file-based navigation' },
          { name: 'TypeScript', detail: 'Strict mode type safety' },
          { name: 'SQLite', detail: 'expo-sqlite with versioned migrations' },
        ],
      },
      highlights: {
        title: 'Engineering Highlights',
        items: [
          {
            title: 'Feature-Based Architecture',
            description: 'Domain-separated feature modules (home, planner, task, notes, reminder, profile, finance) paired with co-located *.styles.ts theme factories.',
          },
          {
            title: 'Local Database & Persistence',
            description: 'SQLite schema with versioned migrations, repository abstractions, and custom error handling for finance data; AsyncStorage for MVP productivity modules.',
          },
          {
            title: 'Notification Reliability',
            description: 'Local reminder scheduling via expo-notifications with exact alarm handling on Android and schedule reconciliation on app startup and resume.',
          },
          {
            title: 'Zero-Dependency Unit Testing',
            description: 'Pure controllers, repositories, calculations, and theme tokens tested directly with Node.js built-in test runner (node --test) and strict tsc checks.',
          },
        ],
      },
      status: {
        title: 'Development Status',
        releasedLabel: 'MVP Released',
        version: KALARU_VERSION,
        versionNote: 'MVP completed (Onboarding, Home, Planner, Tasks, Notes, Reminders, Profile).',
        currentLabel: 'Current Development',
        currentTitle: 'Post-MVP Development',
        currentNote: 'The application continues to evolve through feature improvements and enhancements, including ongoing personal finance modules.',
      },
      links: {
        title: 'Repository & Walkthrough',
        subtitle: 'Source code is currently private. Happy to walk through the architecture and implementation upon request.',
      },
    },
  },
  id: {
    backToProjects: 'Kembali ke Proyek',
    featuredBadge: 'Proyek Unggulan',
    categoryBadge: 'Aplikasi Mobile',
    projectType: 'Proyek Pribadi',
    statusBadge: `${KALARU_VERSION} — MVP Dirilis`,
    title: 'Kalaru',
    subtitle: 'Aplikasi Produktivitas & Keuangan Pribadi',
    tagline: 'Aplikasi mobile yang menyatukan tugas harian, catatan, dan pengelolaan keuangan pribadi dalam satu pengalaman yang terintegrasi.',
    viewProject: 'Lihat Proyek',
    privateRepoLabel: 'Repositori Privat',
    sections: {
      overview: {
        title: 'Ringkasan',
        p1: 'Kalaru ("Kala & Ruang" — Atur waktumu, bangun ruangmu) adalah aplikasi produktivitas pribadi offline-first yang dirancang untuk mengelola perencanaan harian, catatan cepat, pengingat lokal, dan keuangan pribadi dalam antarmuka yang tenang dan konsisten.',
        p2: 'Dibangun secara end-to-end sebagai proyek pribadi menggunakan React Native dan Expo, Kalaru berfokus pada arsitektur mobile yang rapi, keandalan penyimpanan lokal, serta sistem desain yang konsisten di mode Terang maupun Gelap.',
      },
      features: {
        title: 'Fitur Utama',
        subtitle: 'Modul yang sudah diimplementasikan pada branch main terbaru.',
        items: [
          {
            id: 'home',
            title: 'Home Dashboard',
            description: 'Sapaan personal, jam dua zona waktu, rotasi kutipan motivasi harian, ringkasan agenda hari ini, dan aksi cepat.',
          },
          {
            id: 'tasks',
            title: 'Tugas & Planner',
            description: 'Navigasi kalender mingguan dan bulanan dengan filter tugas dan pengingat terpadu (Semua, Tugas, Pengingat), serta notifikasi lokal.',
          },
          {
            id: 'notes',
            title: 'Catatan',
            description: 'Daftar catatan terkelompok dengan fitur favorit dan editor auto-save yang dilengkapi penanganan error.',
          },
          {
            id: 'profile',
            title: 'Profil & Kustomisasi',
            description: 'Pengelolaan nama dan avatar profil lokal beserta pengaturan tema Terang, Gelap, dan Sistem.',
          },
          {
            id: 'finance',
            title: 'Keuangan',
            description: 'Modul keuangan pribadi berbasis SQLite dengan finance spaces, akun, kategori, grup pengeluaran, dan pencatatan transaksi.',
          },
        ],
      },
      preview: {
        title: 'Pratinjau Aplikasi',
        subtitle: 'Screenshot aktual yang diambil dari branch main terbaru.',
      },
      techStack: {
        title: 'Tech Stack',
        items: [
          { name: 'React Native', detail: '0.88.2 · UI mobile lintas platform' },
          { name: 'Expo', detail: 'SDK 58 · Navigasi berbasis file Expo Router' },
          { name: 'TypeScript', detail: 'Strict mode untuk keamanan tipe' },
          { name: 'SQLite', detail: 'expo-sqlite dengan migrasi terversi' },
        ],
      },
      highlights: {
        title: 'Sorotan Teknis',
        items: [
          {
            title: 'Arsitektur Berbasis Fitur',
            description: 'Modul domain yang terpisah rapi (home, planner, task, notes, reminder, profile, finance) dengan file *.styles.ts terpusat berbasis theme token.',
          },
          {
            title: 'Database & Persistensi Lokal',
            description: 'Skema SQLite dengan migrasi terversi, pola repository, dan error handling khusus untuk data keuangan; AsyncStorage untuk modul produktivitas MVP.',
          },
          {
            title: 'Keandalan Notifikasi',
            description: 'Penjadwalan pengingat lokal lewat expo-notifications dengan penanganan exact alarm Android serta rekonsiliasi jadwal saat startup dan resume aplikasi.',
          },
          {
            title: 'Unit Testing Tanpa Dependensi Eksternal',
            description: 'Logika murni (controller, repository, kalkulasi, theme token) diuji langsung dengan test runner bawaan Node.js (node --test) dan validasi TypeScript strict.',
          },
        ],
      },
      status: {
        title: 'Status Pengembangan',
        releasedLabel: 'MVP Dirilis',
        version: KALARU_VERSION,
        versionNote: 'MVP selesai (Onboarding, Beranda, Planner, Tugas, Catatan, Pengingat, Profil).',
        currentLabel: 'Pengembangan Saat Ini',
        currentTitle: 'Pengembangan Post-MVP',
        currentNote: 'Aplikasi terus berkembang melalui peningkatan fitur dan penyempurnaan, termasuk pengembangan modul keuangan pribadi.',
      },
      links: {
        title: 'Repositori & Diskusi Teknis',
        subtitle: 'Kode sumber saat ini bersifat privat. Arsitektur dan implementasi dapat didiskusikan saat sesi wawancara atau atas permintaan.',
      },
    },
  },
} as const;
