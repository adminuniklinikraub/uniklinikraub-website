export type Locale = 'ms' | 'en';

export interface LocalizedText {
  ms: string;
  en: string;
}

export interface ClinicService {
  id: string;
  category: 'joint' | 'weight' | 'general' | 'family' | 'screening';
  title: LocalizedText;
  shortDesc: LocalizedText;
  badge: LocalizedText;
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export interface TeamMember {
  id: string;
  name: string;
  role: LocalizedText;
  credential: LocalizedText;
  image: string;
  initials: string;
  accent: string;
}

export interface PanelPartner {
  id: string;
  name: string;
  subtitle?: string;
  logo: string;
  accentColor: string;
}

export interface BnplPartner {
  id: string;
  name: string;
  subtitle: LocalizedText;
  logo: string;
  logoBg?: string;
}

export const CLINIC = {
  name: 'U.n.i KLINIK Raub',
  shortName: 'U.n.i KLINIK',
  city: 'Raub',
  owner: 'Owned by Oakwood Wellness Sdn Bhd',
  taglineMs: 'Sakit? Kami ada skill, bukan sekadar pil.',
  taglineEn: 'In pain? We bring skill, not just pills.',
  footerSlogan: 'Compassionate Care, Exceptional Results',
  address: '77, Tingkat Bawah, Jalan Tun Razak, 27600 Raub, Pahang Darul Makmur',
  phoneDisplay: '+6018-667 6674',
  phoneRaw: '60186676674',
  email: 'admin@uniklinikraub.com.my',
  hours: {
    ms: 'Buka Setiap Hari · 9:00 AM – 6:00 PM',
    en: 'Open Daily · 9:00 AM – 6:00 PM',
  },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=U.n.i+KLINIK+Raub+77+Jalan+Tun+Razak+27600+Raub+Pahang',
  wazeUrl: 'https://waze.com/ul?q=U.n.i+KLINIK+Raub+Jalan+Tun+Razak',
  socials: {
    instagram: 'https://www.instagram.com/uniklinikraub/',
    instagramHandle: '@uniklinikraub',
    facebook: 'https://www.facebook.com/p/UNI-Klinik-Raub-61573224952046/',
    tiktok: 'https://www.tiktok.com/@uniklinik.raub',
    whatsappChannel: 'https://whatsapp.com/channel/0029Vb8PVujJP21DEwCnjX2q',
  },
};

export const PATIENT_AREAS = [
  'Raub',
  'Kuala Lipis',
  'Gua Musang',
  'Jerantut',
  'Temerloh',
  'Kuantan',
  'Mentakab',
  'Melaka',
  'Kota Bharu',
  'Lembah Klang',
];

export const SERVICES: ClinicService[] = [
  // Tab 1: Sendi & Fisioterapi (Fokus Utama — makin dapat sambutan)
  {
    id: 'knee-treatment',
    category: 'joint',
    title: { ms: 'Rawatan Lutut & Sendi', en: 'Knee & Joint Treatment' },
    shortDesc: {
      ms: 'Penilaian sendi menyeluruh serta rawatan suntikan terpilih untuk membantu pesakit bergerak selesa semula.',
      en: 'Comprehensive joint assessment and targeted injections to help patients move comfortably again.',
    },
    badge: { ms: 'Popular', en: 'Popular' },
  },
  {
    id: 'pain-management',
    category: 'joint',
    title: { ms: 'Pengurusan Kesakitan', en: 'Pain Management' },
    shortDesc: {
      ms: 'Pendekatan klinikal fokus untuk melegakan sakit otot, belakang, peha, dan kecederaan sukan.',
      en: 'Focused clinical care to relieve muscle, back, thigh pain, and sports injuries.',
    },
    badge: { ms: 'Fokus Utama', en: 'Core Focus' },
  },
  {
    id: 'physiotherapy',
    category: 'joint',
    title: { ms: 'Rawatan Fisioterapi', en: 'Physiotherapy Treatment' },
    shortDesc: {
      ms: 'Terapi pemulihan fizikal berpandu untuk sakit pinggang, bahu, lutut, kekejangan otot dan rehabilitasi kecederaan.',
      en: 'Guided physical rehabilitation for back, shoulder, and knee pain, muscle stiffness, and injury recovery.',
    },
    badge: { ms: 'Permintaan Tinggi', en: 'High Demand' },
  },

  // Tab 2: Pengurusan Berat Badan (Kategori Khas — patuh & profesional)
  {
    id: 'doctor-supervised-weight',
    category: 'weight',
    title: { ms: 'Seliaan Doktor', en: 'Doctor-Guided Care' },
    shortDesc: {
      ms: 'Program pengurusan berat badan terancang di bawah seliaan doktor — pilihan rawatan ditentukan selepas penilaian kesihatan.',
      en: 'Structured weight management program supervised by a doctor — treatment options are determined after a health assessment.',
    },
    badge: { ms: 'Penilaian Klinikal', en: 'Clinical Assessment' },
  },
  {
    id: 'appetite-control',
    category: 'weight',
    title: { ms: 'Kawalan Selera', en: 'Appetite Control' },
    shortDesc: {
      ms: 'Pendekatan perubatan dan pelan gaya hidup bagi membantu mengawal selera makan secara berperingkat dan selamat.',
      en: 'Medical and lifestyle guidance designed to support gradual, safe appetite management.',
    },
    badge: { ms: 'Pelan Peribadi', en: 'Personal Plan' },
  },
  {
    id: 'ongoing-monitoring',
    category: 'weight',
    title: { ms: 'Pemantauan Berkala', en: 'Ongoing Monitoring' },
    shortDesc: {
      ms: 'Susulan berkala dan konsultasi peribadi bersama doktor bagi memastikan kemajuan yang selamat dan konsisten.',
      en: 'Regular follow-ups and private doctor consultations to ensure safe, consistent progress.',
    },
    badge: { ms: 'Susulan Doktor', en: 'Doctor Follow-up' },
  },
  {
    id: 'puro-fenofitto',
    category: 'weight',
    title: { ms: 'PURO Fenofitto', en: 'PURO Fenofitto' },
    shortDesc: {
      ms: 'Pilihan sokongan pengurusan berat badan & kesihatan metabolik sebagai pelengkap pelan pemakanan dan gaya hidup sihat.',
      en: 'Weight management & metabolic wellness support designed to complement a balanced diet and healthy lifestyle.',
    },
    badge: { ms: 'Sokongan Metabolik', en: 'Metabolic Support' },
  },

  // Tab 3: Rawatan & Prosedur
  {
    id: 'outpatient',
    category: 'general',
    title: { ms: 'Rawatan Pesakit Luar', en: 'Outpatient Treatment' },
    shortDesc: {
      ms: 'Diagnosis tepat dan rawatan harian untuk demam, batuk, selesema serta masalah kesihatan umum.',
      en: 'Accurate diagnosis and everyday care for fever, cough, flu, and general health concerns.',
    },
    badge: { ms: 'Harian', en: 'Daily Care' },
  },
  {
    id: 'minor-surgery',
    category: 'general',
    title: { ms: 'Pembedahan Kecil', en: 'Minor Surgery' },
    shortDesc: {
      ms: 'Prosedur pembedahan kecil yang selamat, kemas dan bersih oleh doktor berpengalaman.',
      en: 'Safe, clean, and precise minor surgical procedures performed by an experienced doctor.',
    },
    badge: { ms: 'Klinikal', en: 'Clinical' },
  },
  {
    id: 'circumcision',
    category: 'general',
    title: { ms: 'Khatan Kanak-kanak (Lelaki)', en: 'Boys Circumcision (Khatan)' },
    shortDesc: {
      ms: 'Perkhidmatan berkhatan untuk budak lelaki dalam suasana selesa, bersih dan pemantauan rapi oleh doktor.',
      en: 'Safe and comfortable circumcision service for boys in a clean setting with close doctor care.',
    },
    badge: { ms: 'Baharu', en: 'Featured' },
  },

  // Tab 3: Kesihatan Asas Ibu & Wanita (tanpa janji scan 4D/5D)
  {
    id: 'maternal',
    category: 'family',
    title: { ms: 'Penjagaan Asas Ibu Mengandung', en: 'Basic Antenatal Care' },
    shortDesc: {
      ms: 'Konsultasi awal & pemantauan kesihatan asas kehamilan (bukan imbasan 4D/5D atau perkhidmatan pakar O&G).',
      en: 'Early consultation and routine basic pregnancy monitoring (does not include 4D/5D scans or O&G specialist services).',
    },
    badge: { ms: 'Penjagaan Asas', en: 'Basic Care' },
  },
  {
    id: 'women-wellness',
    category: 'family',
    title: { ms: 'Saringan Asas Kesihatan Wanita', en: 'Basic Women Health Screening' },
    shortDesc: {
      ms: 'Pemeriksaan kesihatan rutin wanita & konsultasi privasi untuk kesejahteraan harian.',
      en: 'Routine women health checks and private consultations for everyday wellbeing.',
    },
    badge: { ms: 'Privasi', en: 'Private' },
  },
  {
    id: 'immunization',
    category: 'family',
    title: { ms: 'Imunisasi Dewasa & Kanak-kanak', en: 'Adult & Child Immunization' },
    shortDesc: {
      ms: 'Perlindungan vaksin untuk bayi, kanak-kanak, dewasa serta keperluan perjalanan.',
      en: 'Vaccination protection for infants, children, adults, and travel needs.',
    },
    badge: { ms: 'Pencegahan', en: 'Prevention' },
  },

  // Tab 5: Saringan & Check-up
  {
    id: 'health-screening',
    category: 'screening',
    title: { ms: 'Saringan Kesihatan Umum', en: 'General Health Screening' },
    shortDesc: {
      ms: 'Saringan menyeluruh untuk mengesan awal diabetes, kolestrol, tekanan darah & kesihatan organ.',
      en: 'Comprehensive screening to detect diabetes, cholesterol, blood pressure & organ health early.',
    },
    badge: { ms: 'Pencegahan', en: 'Preventive' },
  },
  {
    id: 'pre-university',
    category: 'screening',
    title: { ms: 'Pemeriksaan Pra-Universiti', en: 'Pre-University Check-up' },
    shortDesc: {
      ms: 'Pemeriksaan kesihatan pantas lengkap dengan pengesahan borang untuk kemasukan IPT & kerja.',
      en: 'Fast medical check-up with official form endorsement for university entry and employment.',
    },
    badge: { ms: 'Pantas', en: 'Express' },
  },
  {
    id: 'hajj-umrah',
    category: 'screening',
    title: { ms: 'Pemeriksaan Haji & Umrah', en: 'Hajj & Umrah Check-up' },
    shortDesc: {
      ms: 'Saringan kesihatan serta suntikan vaksin wajib/tambahan untuk bakal jemaah Haji & Umrah.',
      en: 'Health clearance and required/recommended vaccines for Hajj and Umrah pilgrims.',
    },
    badge: { ms: 'Jemaah', en: 'Pilgrims' },
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-location',
    question: {
      ms: 'Di mana lokasi U.n.i KLINIK Raub dan bila waktu operasinya?',
      en: 'Where is U.n.i KLINIK Raub located and what are the opening hours?',
    },
    answer: {
      ms: 'Kami terletak di 77, Tingkat Bawah, Jalan Tun Razak, 27600 Raub, Pahang (bersebelahan KWSP/EPF Raub). Klinik dibuka setiap hari termasuk hujung minggu dari 9:00 AM hingga 6:00 PM.',
      en: 'We are located at 77, Ground Floor, Jalan Tun Razak, 27600 Raub, Pahang (next to KWSP/EPF Raub). Open daily including weekends from 9:00 AM to 6:00 PM.',
    },
  },
  {
    id: 'faq-physio',
    question: {
      ms: 'Adakah klinik menyediakan rawatan fisioterapi, lutut & pengurusan kesakitan di Raub?',
      en: 'Does the clinic provide physiotherapy, knee & pain management in Raub?',
    },
    answer: {
      ms: 'Ya. U.n.i KLINIK Raub memfokuskan rawatan lutut & sendi, pengurusan kesakitan serta rawatan fisioterapi untuk sakit belakang, lutut, bahu dan kecederaan sukan. Ramai pesakit kami datang dari Raub, Kuala Lipis, Jerantut, Temerloh, Kuantan, Mentakab, Melaka, Kota Bharu dan sekitar Lembah Klang.',
      en: 'Yes. U.n.i KLINIK Raub focuses on knee & joint care, pain management, and physiotherapy for back, knee, shoulder pain, and sports injuries. Patients visit us from Raub, Kuala Lipis, Jerantut, Temerloh, Kuantan, Mentakab, Melaka, Kota Bharu, and the Klang Valley.',
    },
  },
  {
    id: 'faq-khatan',
    question: {
      ms: 'Adakah perkhidmatan khatan untuk budak lelaki disediakan?',
      en: 'Do you offer circumcision (khatan) services for boys?',
    },
    answer: {
      ms: 'Ya, kami menyediakan perkhidmatan berkhatan untuk budak lelaki oleh doktor berpengalaman dalam suasana bersih dan selesa. Sila tempah slot awal melalui WhatsApp di +6018-667 6674.',
      en: 'Yes, we provide safe and comfortable circumcision services for boys by an experienced doctor. Please book an appointment in advance via WhatsApp at +6018-667 6674.',
    },
  },
  {
    id: 'faq-panels',
    question: {
      ms: 'Panel klinik dan kaedah bayaran BNPL apa yang diterima?',
      en: 'Which panel partners and BNPL payment methods are accepted?',
    },
    answer: {
      ms: 'Kami menerima 8 rakan panel: MARA, MRSM, UiTM, mednefits, PMCare, PeKa B40, e-MAS dan ASP. Kami juga menerima bayaran Tunai/QR serta Buy Now Pay Later (BNPL) melalui Atome dan SPayLater untuk rawatan terpilih.',
      en: 'We accept 8 panel partners: MARA, MRSM, UiTM, mednefits, PMCare, PeKa B40, e-MAS, and ASP. We also accept Cash/QR and Buy Now Pay Later (BNPL) via Atome and SPayLater for eligible treatments.',
    },
  },
  {
    id: 'faq-weight',
    question: {
      ms: 'Adakah U.n.i KLINIK Raub menyediakan program Pengurusan Berat Badan?',
      en: 'Does U.n.i KLINIK Raub offer a Weight Management program?',
    },
    answer: {
      ms: 'Ya. Kami menyediakan program Pengurusan Berat Badan di bawah seliaan doktor merangkumi penilaian kesihatan, kawalan selera, pemantauan berkala serta pilihan sokongan metabolik seperti PURO Fenofitto. Semua pilihan terapi perubatan akan dibincangkan secara peribadi semasa konsultasi.',
      en: 'Yes. We offer a doctor-supervised Weight Management program covering health assessment, appetite guidance, ongoing monitoring, and metabolic support options such as PURO Fenofitto. All medical therapy options are discussed privately during consultation.',
    },
  },
  {
    id: 'faq-maternal',
    question: {
      ms: 'Apakah skop pemeriksaan ibu mengandung dan wanita di sini?',
      en: 'What is included in your maternal and women health services?',
    },
    answer: {
      ms: 'Kami menyediakan penjagaan asas kehamilan, konsultasi awal dan saringan asas kesihatan wanita. Kami tidak menyediakan imbasan 4D/5D atau perkhidmatan pakar O&G hospital.',
      en: 'We offer basic antenatal care, early consultations, and routine basic women health screenings. We do not provide 4D/5D scans or hospital O&G specialist services.',
    },
  },
];

export const TEAM: TeamMember[] = [
  {
    id: 'dr-eliana',
    name: 'Dr Eliana Mastura',
    role: { ms: 'Pengarah / Doktor Residen', en: 'Director / Resident Doctor' },
    credential: { ms: 'MD (Moscow, Russia)', en: 'MD (Moscow, Russia)' },
    image: '/images/team/dr-eliana-web.png',
    initials: 'DE',
    accent: 'from-[#113370] to-[#1D4691]',
  },
  {
    id: 'siti-aisha',
    name: 'Siti Nooraizatul Aisha',
    role: { ms: 'Pembantu Klinik', en: 'Clinic Assistant' },
    credential: { ms: 'Diploma Farmasi', en: 'Diploma in Pharmacy' },
    image: '/images/team/aisha-web.png',
    initials: 'SA',
    accent: 'from-[#E84C3D] to-[#FF6B5C]',
  },
  {
    id: 'fan-jolin',
    name: 'Fan Jolin',
    role: { ms: 'Pembantu Klinik', en: 'Clinic Assistant' },
    credential: { ms: '', en: '' },
    image: '/images/team/fan-jolin-web.png',
    initials: 'FJ',
    accent: 'from-[#1D4691] to-[#3B69B8]',
  },
];

export const PANELS: PanelPartner[] = [
  {
    id: 'mara',
    name: 'MARA',
    subtitle: 'Majlis Amanah Rakyat',
    logo: '/images/panels/MARA.png',
    accentColor: '#004B87',
  },
  {
    id: 'mrsm',
    name: 'MRSM',
    subtitle: 'Maktab Rendah Sains MARA',
    logo: '/images/panels/mrsm.png',
    accentColor: '#113370',
  },
  {
    id: 'uitm',
    name: 'UiTM',
    subtitle: 'Universiti Teknologi MARA',
    logo: '/images/panels/uitm.png',
    accentColor: '#5B21B6',
  },
  {
    id: 'mednefits',
    name: 'mednefits',
    subtitle: 'Corporate Health Benefits',
    logo: '/images/panels/mednefits.png',
    accentColor: '#0093DD',
  },
  {
    id: 'pmcare',
    name: 'PMCare',
    subtitle: 'Healthcare TPA',
    logo: '/images/panels/pmcare.png',
    accentColor: '#006837',
  },
  {
    id: 'pekab40',
    name: 'PeKa B40',
    subtitle: 'Skim Peduli Kesihatan',
    logo: '/images/panels/peka%20b40.png',
    accentColor: '#E84C3D',
  },
  {
    id: 'emas',
    name: 'e-MAS',
    subtitle: 'Eximius Medical Admin Solutions',
    logo: '/images/panels/image.png',
    accentColor: '#D97706',
  },
  {
    id: 'asp',
    name: 'ASP',
    subtitle: 'ASP Medical Group',
    logo: '/images/panels/ASP.png',
    accentColor: '#B91C1C',
  },
];

export const BNPL_PARTNERS: BnplPartner[] = [
  {
    id: 'atome',
    name: 'Atome',
    subtitle: {
      ms: 'Ansuran 3 bulan mudah',
      en: 'Easy 3-month installments',
    },
    logo: '/images/BNPL/atome.png',
    logoBg: 'bg-[#F0FF5E]',
  },
  {
    id: 'spaylater',
    name: 'SPayLater',
    subtitle: {
      ms: 'Bayar fleksibel ShopeePay',
      en: 'Flexible ShopeePay option',
    },
    logo: '/images/BNPL/spaylater.png',
    logoBg: 'bg-white',
  },
];

export const INSTAGRAM_FALLBACK_POSTS = [
  {
    id: 'ig-1',
    caption: {
      ms: 'Sakit lutut & sendi mengganggu aktiviti harian? Dapatkan penilaian klinikal terus bersama doktor kami.',
      en: 'Knee & joint pain disrupting your day? Get a clinical assessment directly with our doctor.',
    },
    tag: { ms: 'Rawatan Sendi', en: 'Joint Care' },
    url: 'https://www.instagram.com/uniklinikraub/',
    gradient: 'from-[#113370] via-[#1D4691] to-[#0B224D]',
  },
  {
    id: 'ig-2',
    caption: {
      ms: 'Pemeriksaan kesihatan Haji, Umrah & Pra-Universiti pantas setiap hari 9AM–6PM.',
      en: 'Fast Hajj, Umrah & Pre-University health check-ups daily from 9AM–6PM.',
    },
    tag: { ms: 'Saringan', en: 'Screening' },
    url: 'https://www.instagram.com/uniklinikraub/',
    gradient: 'from-[#E84C3D] via-[#D83B2C] to-[#113370]',
  },
  {
    id: 'ig-3',
    caption: {
      ms: 'Menerima 8 rakan panel termasuk MARA, MRSM, UiTM, PMCare, PeKa B40, mednefits, e-MAS & ASP.',
      en: 'Accepting 8 panel partners including MARA, MRSM, UiTM, PMCare, PeKa B40, mednefits, e-MAS & ASP.',
    },
    tag: { ms: 'Info Panel', en: 'Panel Info' },
    url: 'https://www.instagram.com/uniklinikraub/',
    gradient: 'from-[#0B224D] via-[#173D84] to-[#E84C3D]',
  },
  {
    id: 'ig-4',
    caption: {
      ms: 'Imunisasi dewasa & kanak-kanak untuk perlindungan berterusan keluarga tersayang di Raub.',
      en: 'Adult & child immunization for continuous protection of your loved ones in Raub.',
    },
    tag: { ms: 'Imunisasi', en: 'Immunization' },
    url: 'https://www.instagram.com/uniklinikraub/',
    gradient: 'from-[#1D4691] via-[#2C5FB8] to-[#0B224D]',
  },
];
