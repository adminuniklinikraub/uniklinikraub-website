# U.n.i KLINIK Raub — Website

Laman web rasmi dwibahasa (**Bahasa Melayu** & **English**) untuk **U.n.i KLINIK Raub** (*Owned by Oakwood Wellness Sdn Bhd*), dibina dengan **Astro 5** + **Tailwind CSS v4** dan dihoskan secara percuma di **Cloudflare**.

## Ciri-ciri Utama
- **Dwibahasa (BM + EN):** Laluan `/` (Bahasa Melayu), `/en/` (English), `/faq/`, dan `/en/faq/`.
- **Reka Bentuk Moden Glassmorphic:** Menggabungkan warna identiti **U.n.i Navy (`#113370`)** dan **Coral Red (`#E84C3D`)** dengan latar belakang *wave-y* berlapis.
- **Peta Semenanjung Malaysia Interaktif:** Menunjukkan garisan sempadan negeri & laluan pesakit menuju ke **Raub** dari **Kuala Lipis, Gua Musang, Jerantut, Temerloh, Kuantan, Mentakab, Melaka, Kota Bharu & Lembah Klang**.
- **Pasukan Klinik:** Potret lutsinar yang dioptimumkan untuk web (`Dr Eliana Mastura`, `Siti Nooraizatul Aisha — Diploma Farmasi`, `Fan Jolin`).
- **4 Kategori Servis Klinikal (12 Servis):**
  - *Sendi & Fisioterapi:* Rawatan Lutut & Sendi, Pengurusan Kesakitan, Rawatan Fisioterapi
  - *Rawatan & Prosedur:* Rawatan Pesakit Luar, Pembedahan Kecil, Khatan Kanak-kanak (Lelaki)
  - *Ibu & Wanita (Asas):* Penjagaan Asas Ibu Mengandung (bukan 4D/5D), Saringan Asas Kesihatan Wanita, Imunisasi Dewasa & Kanak-kanak
  - *Saringan & Check-up:* Saringan Kesihatan Umum, Pemeriksaan Pra-Universiti, Pemeriksaan Haji & Umrah
- **Google Reviews (`5.0 / 5.0`):** *Dual-row infinite marquee* dengan **12 ulasan sebenar** (8 ulasan 5-bintang Google Maps + 4 testimoni pesakit).
- **8 Panel Klinik (3D Coverflow Carousel):** MARA, MRSM, UiTM, mednefits, PMCare, PeKa B40, e-MAS, ASP.
- **Buy Now, Pay Later (BNPL):** Atome & SPayLater.
- **Smart WhatsApp Booking Modal:** Borang pantas yang menjana mesej tempahan tersusun terus ke WhatsApp `+6018-667 6674`.
- **Instagram Hub (`@uniklinikraub`):** Sedia *auto-sync* melalui JSON feed `behold.so` (`PUBLIC_BEHOLD_FEED_URL`).
- **SEO & GEO Ready:** `public/llms.txt`, `public/robots.txt`, `public/sitemap.xml`, dan JSON-LD (`MedicalClinic` + `FAQPage`).

## Struktur Fail Penting
```text
public/
├── images/
│   ├── logo-uni-klinik-trimmed.png
│   ├── hero-clinic.jpeg
│   ├── clinic-interior.jpeg
│   ├── BNPL/          # atome.png, spaylater.png
│   ├── panels/        # 8 logo panel rasmi
│   └── team/          # Potret lutsinar web (*-web.png)
├── llms.txt           # Ringkasan fakta untuk AI search (Gemini/Claude/ChatGPT)
├── robots.txt
└── sitemap.xml
src/
├── components/        # Navbar, Hero, FeatureBento, ServicesShowcase, PanelsGrid, dll.
├── data/              # clinic.ts, i18n.ts, reviews.ts
├── layouts/           # BaseLayout.astro (Meta SEO + JSON-LD)
└── pages/             # index.astro, faq.astro, en/index.astro, en/faq.astro
```

## Pembangunan Tempatan
```bash
npm install
npm run dev      # Pratonton di localhost:4321
npm run build    # Bina fail statik ke folder dist/
```

Untuk mengaktifkan *auto-sync* Instagram, salin `.env.example` kepada `.env` dan isi:
```env
PUBLIC_BEHOLD_FEED_URL=https://feeds.behold.so/<feed-id>
```

## Deployment (Cloudflare)
- **Framework preset:** `Astro`
- **Build command:** `npm run build`
- **Build output directory:** `dist`

> **Nota DNS Emel:** Sebelum menukar nameserver `uniklinikraub.com.my` ke Cloudflare, pastikan semua rekod **MX, SPF, DKIM & DMARC** untuk emel `admin@uniklinikraub.com.my` disalin tepat seperti asal.
