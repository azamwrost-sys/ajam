import hsiLogo from '../assets/portfolio/hsi-logo.webp';
import profileAzam from '../assets/portfolio/profile-azam.webp';
import projectEbook from '../assets/portfolio/project-ebook.webp';
import projectAqidatuna from '../assets/portfolio/project-aqidatuna.webp';
import projectPoster from '../assets/portfolio/project-poster.webp';
import buktiFolderArc from '../assets/portfolio/bukti-folder-arc.webp';
import sditLogo from '../assets/portfolio/sdit-bina-auladi-logo.webp';
import lenteraLogo from '../assets/portfolio/lentera-sunnah-madani-logo.webp';
import hsiBoardingPhoto from '../assets/portfolio/hsi-boarding-photo.webp';
import lenteraSunnahPhoto from '../assets/portfolio/lentera-sunnah-photo.jpg';

export const ASSETS = {
  hsiLogo,
  profileAzam,
  projectEbook,
  projectAqidatuna,
  projectPoster,
  buktiFolderArc,
  sditLogo,
  lenteraLogo,
  hsiBoardingPhoto,
  lenteraSunnahPhoto,
  sditBinaAuladiPhoto: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_09.14.09_17bbbd7b.jpeg',
  stadiumHero: '/src/assets/images/qatar_stadium_hero_1797818297636.jpg',
  trophyShowcase: '/src/assets/images/qatar_trophy_showcase_1797818299592.jpg',
  footballPitch: '/src/assets/images/qatar_football_pitch_1797818301430.jpg',
};

export type WorkCategory = 'Semua' | 'IT' | 'EN' | 'DEEN' | 'Mandiri';

export interface ProjectItem {
  id: string;
  category: Exclude<WorkCategory, 'Semua' | 'EN'>;
  kind: string;
  title: string;
  summary: string;
  details: string;
  highlights: string[];
  image: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ebook',
    category: 'IT',
    kind: 'E-book',
    title: 'Project Ebook',
    summary: 'Tugas ebook dengan materi dan tampilan visual yang disusun untuk dibaca dengan mudah.',
    details:
      'E-book orisinal yang dirancang di Canva sebagai bagian dari Fase Digital Product. Fokus utamanya memadukan materi yang terstruktur, hierarki tipografi yang nyaman dibaca, serta ilustrasi yang membantu pemahaman pembaca.',
    highlights: [
      'Materi dirangkum sistematis dari dasar hingga aplikasi praktis',
      'Tata letak halaman rapi dengan palet warna konsisten',
      'Dirancang siap dibaca di layar ponsel maupun desktop',
    ],
    image: ASSETS.projectEbook,
  },
  {
    id: 'arc-archive',
    category: 'IT',
    kind: 'Arsip ARC 01–16',
    title: 'ARC 01–16',
    summary: 'Kumpulan tugas dan dokumentasi belajar IT dari ARC 01 hingga ARC 16 di Google Drive.',
    details:
      'Arsip khusus seluruh tugas IT mulai dari ARC 01 sampai ARC 16 yang dikelompokkan ke dalam empat fase utama: Digital Fluency, Digital Product, Brand Design, dan UI/UX Design.',
    highlights: [
      'ARC 01–04: Digital Fluency (Agustus)',
      'ARC 05–08: Digital Product (September)',
      'ARC 09–12: Brand Design (Oktober)',
      'ARC 13–16: UI/UX Design (November)',
    ],
    image: ASSETS.buktiFolderArc,
  },
  {
    id: 'aqidatuna',
    category: 'DEEN',
    kind: 'Artikel',
    title: 'Syarah Ilmiyah Aqidatuna',
    summary: 'Tugas artikel tentang aqidah, iman, Islam, ihsan, dan rukun iman.',
    details:
      'Artikel pembelajaran diniyyah yang membahas pondasi utama aqidah secara ringkas, runtut, dan mudah dicerna. Materi mencakup keterkaitan antara iman, Islam, ihsan, serta penjelasan pokok-pokok rukun iman.',
    highlights: [
      'Pembahasan iman, Islam, dan ihsan dengan bahasa yang jernih',
      'Struktur subjudul jelas untuk memudahkan pembaca menelaah ulang',
      'Menjaga adab penulisan dan ketelitian rujukan pelajaran',
    ],
    image: ASSETS.projectAqidatuna,
  },
  {
    id: 'poster',
    category: 'Mandiri',
    kind: 'Poster',
    title: 'Project Poster',
    summary: 'Poster dengan susunan visual, gambar, dan teks yang dibuat agar mudah dipahami.',
    details:
      'Karya poster mandiri sebagai latihan komunikasi visual. Menggabungkan pemilihan tipografi yang tegas, keseimbangan ruang kosong, dan penempatan gambar yang mengarahkan mata pembaca pada pesan inti.',
    highlights: [
      'Pesan utama langsung terbaca dalam hitungan detik',
      'Komposisi visual seimbang antara teks dan elemen pendukung',
      'Dikembangkan sebagai portofolio desain untuk kebutuhan dakwah dan edukasi',
    ],
    image: ASSETS.projectPoster,
  },
];

export interface VlogItem {
  id: string;
  label: string;
  size: string;
  url: string;
}

export const VLOG_ITEMS: VlogItem[] = [
  {
    id: 'unit-1',
    label: 'Unit 1',
    size: '19,8 MB',
    url: 'https://drive.google.com/file/d/1K8HvepOVAZurmUUyFt6MyavrgTd60-as/preview',
  },
  {
    id: 'unit-2',
    label: 'Unit 2',
    size: '478,7 MB',
    url: 'https://drive.google.com/file/d/1fb4zsW-TZXiQN4pccSUf_4tTULa3k-Rq/preview',
  },
  {
    id: 'unit-3',
    label: 'Unit 3',
    size: '478,7 MB',
    url: 'https://drive.google.com/file/d/1zOHXYyWE8N4r-kZ7vJExc8OkOl5cu2jg/preview',
  },
  {
    id: 'unit-4',
    label: 'Unit 4',
    size: '628,5 MB',
    url: 'https://drive.google.com/file/d/19TZXYO_ePSSXx4kNgr2thnckwZKeCvoj/preview',
  },
  {
    id: 'unit-5',
    label: 'Unit 5',
    size: '378,5 MB',
    url: 'https://drive.google.com/file/d/1PSPcUFp8M2xoBkztbru8VoXiZeqDfLY3/preview',
  },
  {
    id: 'unit-6',
    label: 'Unit 6',
    size: '36 MB',
    url: 'https://drive.google.com/file/d/166B7PrJDGV7pVPDWSYAI93M7FOpbF0Gv/preview',
  },
  {
    id: 'unit-7',
    label: 'Unit 7',
    size: '429 MB',
    url: 'https://drive.google.com/file/d/1m3UEVJ_Ps64QT30MhZFqwJVHfz_dl5Ro/preview',
  },
  {
    id: 'uts-vlog',
    label: 'UTS Vlog',
    size: '42,7 MB',
    url: 'https://drive.google.com/file/d/1Qh0HsOdDEKdarXOwjwPS5_IPphug2csh/preview',
  },
];

export interface AchievementGroup {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export const ACHIEVEMENT_GROUPS: AchievementGroup[] = [
  {
    id: 'knowledge',
    title: 'Knowledge',
    subtitle: 'Ilmu baru',
    items: [
      'Hardware, OS, dan alur komputer dari input hingga output',
      'Komunikasi visual dan product thinking',
      'Aqidah: iman, Islam, ihsan, dan rukun iman',
      'Bahasa Inggris lewat vlog di setiap unit',
    ],
  },
  {
    id: 'skill',
    title: 'Skill',
    subtitle: 'Keterampilan',
    items: [
      'Menulis artikel',
      'Mendesain poster',
      'Menyusun e-book',
      'Merekam dan mengedit vlog',
      'Merapikan folder belajar di laptop dan Drive',
    ],
  },
  {
    id: 'achievement',
    title: 'Achievement',
    subtitle: 'Pencapaian',
    items: [
      'Sertifikat Tasmi’',
      'Sertifikat Qa’idah Samiriyyah',
      'Penghafal Matan',
    ],
  },
];

export interface ArcPhase {
  code: string;
  title: string;
  range: string;
  featured?: boolean;
  output: string;
  outcome: string;
  folderUrl?: string;
}

export const ARC_DRIVE_FOLDER_URL =
  'https://drive.google.com/drive/folders/1_t6tYPPQLW855ByFW2kRBZyNnSCFvwNJ';

export const ARC_PHASE_FOLDER_URLS = {
  P01: 'https://drive.google.com/drive/folders/1KnqPuW9_x8SE3qqFeenwUKGQLO44HyQ7',
  P02: 'https://drive.google.com/drive/folders/1SYotm6a9xlXGFbd4W2LPgdYGO1dauJY2',
  P03: 'https://drive.google.com/drive/folders/1KPDXNlcoN2UlWA1OgDJ5rGUUdC1rQoR3',
  P04: 'https://drive.google.com/drive/folders/1TnNmZ38tUlAcMx1LUTMoBsYgTBLrTAaL',
} as const;

export const ARC_PHASES: ArcPhase[] = [
  {
    code: 'P01',
    title: 'Digital Fluency',
    range: 'ARC01–04 · Agustus',
    output: 'Bagaimana cara belajar, belajar merapikan folder dan menyamakan.',
    outcome:
      'Paham komponen komputer & PC, belajar dan mengenal OS, serta menyelesaikan masalah dalam keseharian.',
    folderUrl: ARC_PHASE_FOLDER_URLS.P01,
  },
  {
    code: 'P02',
    title: 'Digital Product',
    range: 'ARC05–08 · September',
    featured: true,
    output: 'Membuat rencana jualan online, e-book pertama kali dibuat di Canva.',
    outcome:
      'Menguasai komunikasi dan berpikir (product thinking) untuk jualan serta menjadikan produk bermanfaat.',
    folderUrl: ARC_PHASE_FOLDER_URLS.P02,
  },
  {
    code: 'P03',
    title: 'Brand Design',
    range: 'ARC09–12 · Oktober',
    output: 'Membuat identitas lewat logo.',
    outcome:
      'Membuat audiens paham terhadap apa yang mau disampaikan, membuat logo sendiri untuk identitas, dan menggunakan logo yang berkesan.',
    folderUrl: ARC_PHASE_FOLDER_URLS.P03,
  },
  {
    code: 'P04',
    title: 'UI/UX Design',
    range: 'ARC13–16 · November',
    output: 'Membuat portofolio pakai AI yang tersedia, buat kerangkanya di Figma.',
    outcome:
      'Mempelajari alur perjalanan web, menyatukan satu tombol ke tombol yang lain, serta bisa merevisi dengan AI dan memberikan bukti nyata.',
    folderUrl: ARC_PHASE_FOLDER_URLS.P04,
  },
  {
    code: 'P05',
    title: 'Final Capstone',
    range: 'ARC17 · Desember',
    output: 'Berkreasi di web dengan AI, merangkum dan mengkorelasikan.',
    outcome:
      'Mampu merangkum perjalanan dari awal hingga akhir penutup dan menjadi pembelajaran digital.',
  },
];

export type ArcGroupFilter = 'Semua' | 'P01' | 'P02' | 'P03' | 'P04';

export interface ArcModuleItem {
  id: string;
  code: string;
  phaseCode: Exclude<ArcGroupFilter, 'Semua'>;
  phaseTitle: string;
  month: string;
  url: string;
}

export const ARC_MODULES: ArcModuleItem[] = Array.from({ length: 16 }, (_, idx) => {
  const num = idx + 1;
  const code = `ARC ${String(num).padStart(2, '0')}`;
  if (num <= 4) {
    return {
      id: `arc-${num}`,
      code,
      phaseCode: 'P01',
      phaseTitle: 'Digital Fluency',
      month: 'Agustus',
      url: ARC_PHASE_FOLDER_URLS.P01,
    };
  }
  if (num <= 8) {
    return {
      id: `arc-${num}`,
      code,
      phaseCode: 'P02',
      phaseTitle: 'Digital Product',
      month: 'September',
      url: ARC_PHASE_FOLDER_URLS.P02,
    };
  }
  if (num <= 12) {
    return {
      id: `arc-${num}`,
      code,
      phaseCode: 'P03',
      phaseTitle: 'Brand Design',
      month: 'Oktober',
      url: ARC_PHASE_FOLDER_URLS.P03,
    };
  }
  return {
    id: `arc-${num}`,
    code,
    phaseCode: 'P04',
    phaseTitle: 'UI/UX Design',
    month: 'November',
    url: ARC_PHASE_FOLDER_URLS.P04,
  };
});

export interface JourneyStep {
  number: string;
  title: string;
  body: string;
}

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    number: '01',
    title: 'Mencari tahu “apa itu??”',
    body: 'Tahun terus berjalan tanpa memberi alasan. Di tahun ketiga mondok, di situlah kami menemukan prestasi kami dan menunjukkan segala usaha dalam menghafal.',
  },
  {
    number: '02',
    title: 'Menuju jalan keluar',
    body: 'Setelah lulus dari sekolah menengah pertama, kami pun berpisah ke berbagai sekolah, salah satunya HSI Boarding School.',
  },
  {
    number: '03',
    title: 'Belajar design, edit, ebook, dll.',
    body: 'Di sekolah ini ana mulai belajar yang namanya design, edit, ebook, dan lainnya. Bahkan ana diajarkan juga bagaimana cara membuatnya.',
  },
];

export interface EducationItem {
  id: string;
  level: string;
  school: string;
  logo: string;
  photo: string;
  caption: string;
  aspectClass: string;
  objectPosition?: string;
}

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'sdit',
    level: 'SD',
    school: 'SDIT Bina Auladi',
    logo: ASSETS.sditLogo,
    photo: ASSETS.sditBinaAuladiPhoto,
    caption: 'Kegiatan rihlah kelas 6 SDIT Bina Auladi',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-[center_58%]',
  },
  {
    id: 'lentera',
    level: 'SMP',
    school: 'Lentera Sunnah Madani',
    logo: ASSETS.lenteraLogo,
    photo: ASSETS.lenteraSunnahPhoto,
    caption: 'Kegiatan kebersamaan santri Lentera Sunnah Madani',
    aspectClass: 'aspect-[720/416]',
    objectPosition: 'object-center',
  },
  {
    id: 'hsi',
    level: 'SMA',
    school: 'HSI Boarding School',
    logo: ASSETS.hsiLogo,
    photo: ASSETS.hsiBoardingPhoto,
    caption: 'Kegiatan di HSI Boarding School',
    aspectClass: 'aspect-video',
    objectPosition: 'object-center',
  },
];

export interface HobbyItem {
  id: string;
  number: string;
  title: string;
  short: string;
  detail: string;
  highlight: string;
  image?: string;
}

export const HOBBY_ITEMS: HobbyItem[] = [
  {
    id: 'bola',
    number: '01',
    title: 'Main bola',
    short: 'Saya menyukai bermain bola.',
    detail:
      'Sepak bola jadi cara terbaik untuk menjaga stamina, melatih kerja sama tim, dan melepas penat setelah jam pelajaran. Tema Piala Dunia Qatar 2022 di website ini lahir dari semangat lapangan hijau!',
    highlight: 'Sportivitas, kerja tim, dan strategi permainan.',
    image: ASSETS.footballPitch,
  },
  {
    id: 'poster',
    number: '02',
    title: 'Buat poster',
    short: 'Saya menyukai membuat poster.',
    detail:
      'Mendesain poster bukan sekadar tugas sekolah, tapi juga hobi. Memadukan warna, tipografi, dan pesan agar hasilnya informatif, rapi, dan enak dipandang.',
    highlight: 'Komunikasi visual yang rapi dan bermakna.',
    image: ASSETS.projectPoster,
  },
];

export const MASCOT_TIPS: Record<string, string> = {
  intro: 'Selamat datang di Qatar Cup 2022! Scroll pelan ya...',
  hero: 'Ahlan wa sahlan! Klik aku untuk tendang bola!',
  tentang: 'Kenalan dulu sama Muhammad Khairul Azam!',
  karya: 'Karya IT, DEEN, EN & Mandiri siap dijelajahi!',
  capaian: 'Trofi ilmu, skill, dan prestasi satu semester!',
  fase: 'Lihat 4+1 Fase ARC D. dari nol ke produk digital!',
  perjalanan: 'Setiap perjalanan besar dimulai dari langkah kecil.',
  hobi: 'Main bola? Itu hobi favorit Azam juga!',
  kontak: 'Yuk diskusi project atau kolaborasi dengan adab!',
};
