# Pelan Migrasi & Reka Bentuk Semula: U.n.i KLINIK Raub (Dikemaskini)

## Ringkasan Matlamat
Memindahkan laman web **[uniklinikraub.com.my](https://uniklinikraub.com.my/)** daripada WordPress + Elementor ke laman web statik **Astro + Tailwind CSS v4** yang dihoskan secara **percuma di Cloudflare** (patuh kegunaan komersial untuk `Oakwood Wellness Sdn Bhd`), dengan gaya editorial/glassmorphic ala rujukan Dribbble (*Fulcrum Rocks*) sambil menonjolkan identiti jenama **U.n.i KLINIK Raub**.

---

## Keputusan Yang Telah Disahkan

| Perkara | Keputusan |
| --- | --- |
| **Hosting Percuma** | **Cloudflare Workers Static Assets** (unlimited static bandwidth, SSL percuma, patuh kegunaan komersial) |
| **Skema Warna** | Kanvas cerah sejuk (`#F2F5FC`) + kad glassmorphism ala Dribbble, dengan **U.n.i Navy (`#113370`) & Coral Red (`#E84C3D`) yang menonjol (*standout*)** |
| **Bahasa** | **Dwibahasa (BM + EN)** dengan butang tukar bahasa `BM | EN` di navbar (laluan `/` untuk BM dan `/en` untuk EN — terbaik untuk SEO Google!) |
| **Aset & Logo** | Struktur folder tersusun `public/images/` disediakan; anda hanya perlu masukkan fail gambar asal & logo apabila sedia |
| **Panel Klinik (8 Panel)** | **MARA**, **MARALINER**, **mednefits**, **PMCare**, **PeKa B40**, **e-MAS**, **One-World**, dan **ASP** — kesemuanya dipaparkan dengan logo |
| **Google Reviews** | Seksyen interaktif *spotlight* + kad bergerak halus (*dual-row marquee*, berhenti apabila di-*hover*) untuk menarik perhatian pelawat (~5+ saat) |

---

## Cadangan Tambahan Untuk Semakan

> [!TIP]
> **1. Cadangan Lebih Baik Untuk Tempahan: *Smart WhatsApp Booking Modal***
> Daripada sekadar pautan `wa.me` kosong (dan tanpa kerumitan/kos pangkalan data atau isu PDPA), kita bina **kad kaca tempahan pantas (*Smart Booking Modal*)**:
> - Pesakit pilih **Servis** (cth. Rawatan Lutut, Saringan Kesihatan, Imunisasi, atau *Walk-in*).
> - Pilih **Sesi Masa Pilihan** (`Pagi 9AM–12PM` / `Tengah hari 12PM–3PM` / `Petang 3PM–6PM`) & **Tarikh**.
> - Pilih **Kaedah Bayaran** (`Tunai/QR` atau `Panel` + nama panel).
> - Isi **Nama** (dan simptom ringkas jika mahu).
> - Klik **Hantar ke WhatsApp** → terus buka WhatsApp `+6018-667 6674` dengan **mesej tersusun rapi** (dalam BM atau EN). Staf kaunter boleh terus sahkan slot dengan satu balasan sahaja!
> *(Nanti jika klinik mahu sistem kalendar automatik penuh, boleh disambung ke **Cal.com** percuma.)*

> [!IMPORTANT]
> **2. Instagram Feed Auto-Update (`@uniklinikraub`)**
> Supaya kad-kad Instagram **sentiasa dikemaskini secara automatik** apabila staf memuat naik pos baharu, kita ada 2 pilihan percuma:
> - **Pilihan A — Behold.so JSON Feed (Disyorkan):** Pelan percuma menyediakan URL JSON terus untuk `@uniklinikraub`. Laman web kita akan **mengambil pos terkini & melukis kad gaya glassmorphic kita sendiri** (bukan *iframe* serabut), dan kekal kemas walaupun ada ralat rangkaian.
> - **Pilihan B — Cloudflare Worker Cron + Instagram Graph API:** 100% milik sendiri & tiada had pihak ketiga, tetapi memerlukan setup Meta Developer App + tukar akaun IG ke *Business/Creator*.
> *(Cadangan: Reka bentuk UI kad Instagram kita siapkan dengan data fallback + sokongan terus `PUBLIC_BEHOLD_URL` supaya mudah diaktifkan dalam 2 minit.)*

---

## Seni Bina & Struktur Projek

```mermaid
flowchart LR
    User["Pesakit (BM / EN)"] --> CF["Cloudflare Edge (SSL & CDN Percuma)"]
    CF --> Static["Laman Statik Astro + Tailwind CSS v4"]
    Static --> Modal["Smart Booking Modal (Glassmorphic)"]
    Modal --> WA["WhatsApp Temujanji (+6018-667 6674)"]
    Static --> IG["Behold.so JSON Auto-Sync (@uniklinikraub)"]
    Static --> GR["Google Reviews Spotlight & Marquee"]
    DNS["Cloudflare DNS"] --> CF
    DNS --> MX["Rekod MX Emel (admin@uniklinikraub.com.my)"]
```

### Struktur Folder Aset (`public/images/`)
Anda boleh masukkan gambar asal terus ke lokasi berikut apabila sudah sedia:
```text
public/images/
├── logo-uni-klinik.png          # Logo utama U.n.i KLINIK Raub
├── hero-clinic.jpg              # Gambar luaran/utama klinik (resolusi tinggi)
├── clinic-interior.jpg          # Gambar ruang menunggu / dalaman
├── team-group.jpg               # Gambar beramai-ramai staf klinik
├── team/
│   ├── dr-eliana.jpg            # Dr Eliana Mastura
│   ├── siti-aisha.jpg           # Siti Nooraizatul Aisha
│   └── fan-jolin.jpg            # Fan Jolin
└── panels/
    ├── mara.png
    ├── maraliner.png
    ├── mednefits.png
    ├── pmcare.png
    ├── pekab40.png
    ├── emas.png
    ├── one-world.png
    └── asp.png
```
*(Selagi fail gambar sebenar belum dimasukkan, laman web akan memaparkan placeholder visual/badge tipografi yang kemas tanpa sebarang ikon "broken image".)*

---

## Perubahan Fail Yang Dicadangkan

### 1. Asas Projek & Konfigurasi
#### [NEW] `package.json`, `astro.config.mjs`, `wrangler.jsonc`, `tsconfig.json`
- Setup Astro dengan `i18n` terbina dalam (`defaultLocale: 'ms'`, `locales: ['ms', 'en']`), Tailwind CSS v4, dan konfigurasi `wrangler.jsonc` untuk Cloudflare Workers Static Assets (`./dist`).

### 2. Sistem Reka Bentuk (Dribbble Glassmorphism + U.n.i Identity)
#### [NEW] `src/styles/global.css`
- **Palet Warna Standout:**
  - `--color-canvas`: `#F2F5FC` (kanvas lembut ala Dribbble)
  - `--color-uni-navy`: `#113370` & `#0B224D` (warna identiti utama — tajam, dipercayai & profesional)
  - `--color-uni-coral`: `#E84C3D` & `#FF6352` (aksen identiti — butang utama, tag aktif, penekanan visual)
  - `--color-glass-dark`: `rgba(11, 34, 77, 0.62)` + `backdrop-filter: blur(20px)`
  - `--color-glass-light`: `rgba(255, 255, 255, 0.72)` + `1px solid rgba(255, 255, 255, 0.5)`
- Tipografi: `Plus Jakarta Sans` (display ketat) + `Inter` (teks badan).
- Animasi halus CSS untuk **Google Reviews infinite marquee** (pause-on-hover) & *floating reveal*.

### 3. Data Dwibahasa & Kandungan Klinik
#### [NEW] `src/data/clinic.ts`
- Maklumat klinik, 10 servis lengkap (BM & EN), 3 profil pasukan, 8 rakan panel (berserta laluan fail logo), dan pautan sosial.

#### [NEW] `src/data/i18n.ts`
- Kamus terjemahan penuh `ms` & `en` untuk setiap tajuk, butang, label modal tempahan, dan teks footer.

#### [NEW] `src/data/reviews.ts`
- Data ulasan Google pesakit (nama, rating bintang, tarikh relatif, ulasan asal) + skor purata & pautan terus ke Google Maps U.n.i KLINIK Raub. *(Mudah dikemaskini bila ada ulasan baharu — dan boleh disambung ke Google Places API di masa depan jika mahu.)*

### 4. Komponen Halaman Utama
#### [NEW] `src/components/Navbar.astro`
- Bar navigasi kaca terapung dengan logo `U.n.i KLINIK Raub`, pautan anchor (`Servis`, `Pasukan`, `Ulasan`, `Panel`, `Hubungi`), suis bahasa **`BM | EN`**, dan butang coral **`Temujanji`**.

#### [NEW] `src/components/Hero.astro`
- Latar foto penuh dengan tint gradient Navy gelap (`#0B224D`), tajuk besar editorial dengan aksen Coral, butang `Tempah Temujanji` & `Lihat Servis`.
- **Kad kaca terapung (*floating glass card*)** ala Dribbble di bawah kanan: lencana hijau *live* `"Buka Setiap Hari · 9:00 AM – 6:00 PM"` + pintasan ke Google Maps & WhatsApp.

#### [NEW] `src/components/FeatureBento.astro`
- Grid 2 kad *squircle* besar:
  - **Kad Kiri (Navy Glass):** Fokus utama klinik (Rawatan Sendi, Pembedahan Kecil & Kesihatan Umum) + statistik ringkas.
  - **Kad Kanan (Cerah + Aksen Lembut):** `"Temui Pasukan Kami"` memaparkan kad potret **Dr Eliana Mastura**, **Siti Nooraizatul Aisha**, dan **Fan Jolin**.

#### [NEW] `src/components/ServicesShowcase.astro`
- Seksyen atmosferik dengan **kad glassmorphic Navy bertab *pill* interaktif** (`Rawatan & Sendi`, `Keluarga & Wanita`, `Saringan & Imunisasi`) untuk melayari kesemua **10 servis** dengan butang terus buka *Smart Booking Modal* bagi servis tersebut.

#### [NEW] `src/components/GoogleReviewsSpotlight.astro`
- **Seksyen penarik perhatian (~5 saat)** dengan latar **U.n.i Navy (`#113370`)** penuh + elemen *glow* Coral lembut:
  - **Header Spotlight:** Lencana Google `G` + Rating besar (`4.9 / 5.0` contoh boleh laras) + 5 bintang emas + butang *pill* `"Lihat / Tulis Ulasan di Google"`.
  - **Dual-Row Glassmorphic Marquee:** Dua baris kad ulasan pesakit yang bergerak perlahan berlawanan arah, **berhenti automatik apabila disentuh/di-*hover*** supaya pelawat boleh baca dengan selesa.
  - **Highlighted Review Cards:** Kad dengan *border hairline* berkilau & tag servis (cth. *"Rawatan Lutut"*, *"Imunisasi"*, *"Pembedahan Kecil"*).

#### [NEW] `src/components/PanelsGrid.astro`
- Seksyen bersih memaparkan kesemua **8 logo panel rasmi** (`MARA`, `MARALINER`, `mednefits`, `PMCare`, `PeKa B40`, `e-MAS`, `One-World`, `ASP`) dalam kad kaca kemas & responsif.

#### [NEW] `src/components/InstagramFeed.astro`
- Grid kad gaya Dribbble untuk `@uniklinikraub` dengan integrasi **Behold.so JSON auto-sync** (sediakan pembolehubah `PUBLIC_BEHOLD_FEED_URL`) serta *fallback* kad statik cantik sementara pautan feed belum diisi.

#### [NEW] `src/components/BookingModal.astro`
- Modal glassmorphic **Smart WhatsApp Booking** yang boleh dibuka dari mana-mana butang `Temujanji` / servis (lengkap dengan pra-pilihan servis, sesi masa, tarikh, panel/tunai & janaan mesej WhatsApp dwibahasa).

#### [NEW] `src/components/SplitAppointment.astro`, `src/components/Footer.astro`
- Seksyen 50/50 `"Sakit? Kami ada skill, bukan sekadar pil."`, footer lengkap (`Oakwood Wellness Sdn Bhd`, alamat, emel, pautan sosial, butang WhatsApp terapung) + schema SEO **JSON-LD `MedicalClinic`**.

#### [NEW] `src/layouts/BaseLayout.astro`, `src/pages/index.astro`, `src/pages/en/index.astro`
- Susun atur utama dwibahasa BM (`/`) dan EN (`/en`).

---

## Pelan Pengesahan

### Ujian Automatik
- `npm run build` — pastikan tiada ralat binaan, TypeScript atau Tailwind untuk kedua-dua laluan `/` (BM) dan `/en` (EN).
- Semak `dist/` supaya fail HTML, JSON-LD, dan pautan aset tersedia.

### Pengesahan Manual
- Uji **paparan responsif** pada skrin telefon (375px), tablet (768px), dan desktop (1440px).
- Uji **suis bahasa `BM | EN`**, **tab interaktif 10 servis**, **animasi & hover pause Google Reviews**, **8 logo panel**, serta **Smart WhatsApp Booking Modal** (sahkan mesej yang dijana betul).
- Selepas anda masukkan gambar asal ke `public/images/` & pautan Behold.so, semak semula kesemua imej & deploy ke URL ujian Cloudflare sebelum *cutover* DNS `uniklinikraub.com.my` (dengan mengekalkan rekod MX emel sedia ada).
