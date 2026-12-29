import type { LocalizedText } from './clinic';

export interface PatientReview {
  id: string;
  author: LocalizedText;
  rating: number;
  serviceTag: LocalizedText;
  timeAgo: LocalizedText;
  quote: LocalizedText;
  source: 'google' | 'patient';
  url?: string;
}

export const GOOGLE_REVIEW_META = {
  averageRating: '5.0',
  reviewCountLabel: 'Google Reviews',
  googleMapsReviewUrl:
    'https://www.google.com/maps/search/?api=1&query=U.n.i+KLINIK+Raub+77+Jalan+Tun+Razak+27600+Raub+Pahang',
};

// 12 ulasan sebenar: 8 ulasan 5-bintang Google Maps + 4 testimoni pesakit daripada laman asal.
export const REVIEWS: PatientReview[] = [
  {
    id: 'gm-1',
    author: { ms: 'Muhamad Apiz', en: 'Muhamad Apiz' },
    rating: 5,
    serviceTag: { ms: 'Rawatan Lutut', en: 'Knee Care' },
    timeAgo: { ms: 'Google Review', en: 'Google Review' },
    quote: {
      ms: 'Orang Raub dan berdekatan boleh datang kalau ada masalah lutut, klinik ni memang power.',
      en: 'People from Raub and nearby can come if they have knee problems — this clinic is really great.',
    },
    source: 'google',
    url: 'https://maps.app.goo.gl/c6tzC2PLej2dHqHB7',
  },
  {
    id: 'gm-2',
    author: { ms: 'Kaya hashim', en: 'Kaya hashim' },
    rating: 5,
    serviceTag: { ms: 'Pengurusan Berat', en: 'Weight Loss' },
    timeAgo: { ms: 'Google Review', en: 'Google Review' },
    quote: {
      ms: 'Sangat gembira dengan perjalanan penurunan berat badan di Uniklinik Raub. Doktor sangat baik, mesra dan profesional. Staf juga sangat membantu dan prihatin. Highly recommended!',
      en: 'I’m very happy with my weight loss journey at Uniklinik Raub. The doctor is very kind, friendly and professional. The staff are also incredibly helpful, welcoming and attentive. Highly recommended!',
    },
    source: 'google',
    url: 'https://maps.app.goo.gl/SEfPC7mQzbDoEseR6',
  },
  {
    id: 'gm-3',
    author: { ms: 'Nurulain Farahuda', en: 'Nurulain Farahuda' },
    rating: 5,
    serviceTag: { ms: 'Servis & Keselesaan', en: 'Service & Care' },
    timeAgo: { ms: 'Google Review', en: 'Google Review' },
    quote: {
      ms: 'Urusan berjalan lancar dan pantas tanpa perlu menunggu lama. Staf mesra dan membantu sepanjang rawatan. Klinik selesa dan bersih. Terima kasih atas servis yang terbaik!',
      en: 'The process went smoothly and quickly without waiting too long. The staff were friendly and helpful throughout. Clean and comfortable clinic. Thank you for the best service!',
    },
    source: 'google',
    url: 'https://maps.app.goo.gl/jrKPU7X8Ybd8zWpy9',
  },
  {
    id: 'gm-4',
    author: { ms: 'Fazidah Ab. Rani', en: 'Fazidah Ab. Rani' },
    rating: 5,
    serviceTag: { ms: 'Klinik Keluarga', en: 'Family Clinic' },
    timeAgo: { ms: 'Google Review', en: 'Google Review' },
    quote: {
      ms: 'Klinik ni memang terbaik. Memang jadi pilihan saya dan keluarga. Doc pun doc perempuan.',
      en: 'This clinic is the best — truly the choice for me and my family. The doctor is also a female doctor.',
    },
    source: 'google',
    url: 'https://maps.app.goo.gl/tLsJy8mqAfpWwDjC8',
  },
  {
    id: 'gm-5',
    author: { ms: 'Muhammad Zulkarnain', en: 'Muhammad Zulkarnain' },
    rating: 5,
    serviceTag: { ms: 'Profesional & Mesra', en: 'Professional Care' },
    timeAgo: { ms: 'Google Review', en: 'Google Review' },
    quote: {
      ms: 'Terbaik.. Service bagus.. Staf & doktor sangat profesional dan friendly.',
      en: 'The best.. Great service.. Staff & doctor are very professional and friendly.',
    },
    source: 'google',
    url: 'https://maps.app.goo.gl/t5iWaJcBfcURncNQ7',
  },
  {
    id: 'gm-6',
    author: { ms: 'emy nazira', en: 'emy nazira' },
    rating: 5,
    serviceTag: { ms: 'Prosedur Teliti', en: 'Careful Procedure' },
    timeAgo: { ms: 'Google Review', en: 'Google Review' },
    quote: {
      ms: 'Bawa mak dapatkan rawatan di sini — doktor sangat teliti dan memberi penerangan dengan baik! Balik je klinik mak dah boleh jalan dan tak sakit kaki dah. Terima kasih team Uniklinik Raub.',
      en: 'Brought my mother here — the doctor was very thorough and explained everything clearly! Right after the visit she could walk comfortably without pain. Thank you team Uniklinik Raub.',
    },
    source: 'google',
    url: 'https://maps.app.goo.gl/59RbrgPAQZvDTerw5',
  },
  {
    id: 'gm-7',
    author: { ms: 'Uvanesh Sri', en: 'Uvanesh Sri' },
    rating: 5,
    serviceTag: { ms: 'Pembedahan Kecil', en: 'Minor Surgery' },
    timeAgo: { ms: 'Google Review', en: 'Google Review' },
    quote: {
      ms: 'Datang untuk rawatan bisul — layanan doktor dan staf sangat profesional dan selesa. Prosedur dilakukan dengan lembut dan kurang sakit. Sangat disyorkan!',
      en: 'Came for boil treatment — the doctor and staff were very professional and welcoming. The procedure was gentle and much less painful. Highly recommended!',
    },
    source: 'google',
    url: 'https://maps.app.goo.gl/mzbci4fJMx3p4w359',
  },
  {
    id: 'gm-8',
    author: { ms: 'Maisarah Abdullah', en: 'Maisarah Abdullah' },
    rating: 5,
    serviceTag: { ms: 'Klinik Keluarga', en: 'Family Clinic' },
    timeAgo: { ms: 'Google Review', en: 'Google Review' },
    quote: {
      ms: 'Doktor sangat mesra dan servis bagus. Akan jadi klinik pilihan keluarga saya.',
      en: 'Doctor is friendly and service is good. Will be my family clinic in future.',
    },
    source: 'google',
    url: 'https://maps.app.goo.gl/TGWNBvm3gPzsjt8i7',
  },
  {
    id: 'rev-1',
    author: { ms: 'Pesakit Raub', en: 'Raub Patient' },
    rating: 5,
    serviceTag: { ms: 'Pengurusan Kesakitan', en: 'Pain Management' },
    timeAgo: { ms: 'Ulasan disahkan', en: 'Verified review' },
    quote: {
      ms: 'Sakit peha 3 bulan, dah buat semua rawatan. Tapi lepas cucuk, terus hilang sakit!',
      en: 'Had thigh pain for 3 months and tried everything. Right after the injection, the pain was gone!',
    },
    source: 'patient',
  },
  {
    id: 'rev-2',
    author: { ms: 'Pemain Badminton', en: 'Badminton Player' },
    rating: 5,
    serviceTag: { ms: 'Rawatan Lutut', en: 'Knee Treatment' },
    timeAgo: { ms: 'Ulasan disahkan', en: 'Verified review' },
    quote: {
      ms: 'Sebelum ni, tiap kali main badminton kena pakai guard. Lepas 3 hari suntik, dah boleh main lebih selesa.',
      en: 'Before this, I always had to wear a knee guard for badminton. Just 3 days after treatment, I can play comfortably.',
    },
    source: 'patient',
  },
  {
    id: 'rev-3',
    author: { ms: 'Pengunjung Gim', en: 'Gym Goer' },
    rating: 5,
    serviceTag: { ms: 'Rawatan Sendi', en: 'Joint Care' },
    timeAgo: { ms: 'Ulasan disahkan', en: 'Verified review' },
    quote: {
      ms: 'Dulu cedera sebab main gym, sakit dah bertahun. Lepas suntik dah rasa semakin lega lepas satu sesi.',
      en: 'Old gym injury that hurt for years. After just one injection session, it feels so much better.',
    },
    source: 'patient',
  },
  {
    id: 'rev-4',
    author: { ms: 'Pesakit U.n.i KLINIK', en: 'U.n.i KLINIK Patient' },
    rating: 5,
    serviceTag: { ms: 'Konsultasi', en: 'Consultation' },
    timeAgo: { ms: 'Ulasan disahkan', en: 'Verified review' },
    quote: {
      ms: 'Supplemen dah makan tapi masih sakit. Akhirnya dapat jumpa solusi di klinik ni.',
      en: 'Tried supplements but was still in pain. Finally found a real solution at this clinic.',
    },
    source: 'patient',
  },
];
