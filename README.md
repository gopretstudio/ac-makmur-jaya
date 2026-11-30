# AC Makmur Jaya — Website

Situs profil + katalog untuk **AC Makmur Jaya**, usaha jual beli AC bekas dan barang elektronik bekas di
Tangerang & Jakarta. Dibangun ulang dari situs referensi dengan tampilan yang sama (pixel-accurate),
lalu di-rebrand penuh.

- **Produksi:** https://ud-makmur-jaya.vercel.app
- **Domain yang ditampilkan:** www.acmakmurjaya.com
- **Kontak utama:** 083152828047 · acmakmurjaya.official@gmail.com

## Stack

| Bagian | Teknologi |
| --- | --- |
| Framework | TanStack Start (SSR) + React 19 |
| Routing | TanStack Router, file-based (`src/routes/`) |
| Build | Vite 8 + Nitro (preset `vercel`) |
| Styling | TailwindCSS v4 (`@theme` di `src/styles.css`) |
| Lint/format | Biome 2.6 |
| Bahasa | TypeScript (strict) |

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build produksi (client + SSR)
npm run preview    # pratinjau hasil build
```

## Struktur

```
src/
  routes/                 # route file-based; tipis: hanya head/meta + komponen halaman
    __root.tsx            # shell HTML, <head>, SiteChrome + SiteFooter
    index.tsx             # beranda
    tentang-kami.tsx      # /tentang-kami
    layanan.tsx           # /layanan
    kontak.tsx            # /kontak
    jual-beli-ac-*.tsx    # 2 halaman artikel
  components/
    layout/               # chrome situs
      SiteChrome.tsx      # komposisi: TopBar + SiteHeader + MobileMenu + SearchOverlay + widget
      TopBar.tsx          # bar kontak & sosial
      SiteHeader.tsx      # header sticky (menyusut + blur saat scroll) + nav desktop
      MobileMenu.tsx      # sidemenu mobile
      SearchOverlay.tsx   # overlay pencarian
      Widgets.tsx         # FloatingWhatsApp, BackToTop
      SiteFooter.tsx      # footer
    sections/             # blok halaman, satu file satu section
      Hero.tsx            # carousel 3 slide (panah + drag)
      WelcomeBand.tsx
      About.tsx           # AboutBlock (dipakai beranda + Tentang Kami)
      WhyUs.tsx
      Services.tsx
      Gallery.tsx         # Gallery, GalleryStrip, GalleryGrid + lightbox
      Articles.tsx
      MapSection.tsx
      PageHero.tsx        # PageHero, SubBanner
      BreadcrumbBar.tsx   # BreadcrumbBar, ArtikelStrip
    pages/SubPages.tsx    # Tentang Kami, Layanan, Kontak (merangkai sections)
    blog/BlogPost.tsx     # layout artikel + sidebar
    ui/Sprite.tsx         # sprite ikon SVG + <Icon>
  content/                # data statis (single source of truth)
    articles.ts           # daftar artikel + RECENT_POSTS
    gallery.ts            # daftar foto galeri
    home.ts               # WHY_CARDS, SERVICE_CARDS
    nav.ts                # NAV_LINKS, FOOTER_NAV, SOCIAL_LINKS
  lib/site.ts             # identitas & kontak: alamat, telepon, WA, URL peta
  styles.css              # token warna/font, reset, utilitas (.pw, .btn, animasi, lightbox)
public/images/            # semua aset gambar
```

### Konvensi

- **Route hanya merangkai.** Logika tampilan ada di `components/`; route berisi `head()` (meta/SEO) dan satu komponen.
- **Satu section, satu file.** Section baru → file baru di `components/sections/`, bukan menumpuk di satu file besar.
- **Data statis di `content/`.** Jangan menulis ulang daftar navigasi/artikel di komponen; impor dari `content/`.
- **Kontak & identitas di `lib/site.ts`.** Nomor telepon, alamat, email, URL WhatsApp, dan URL peta hanya didefinisikan sekali.
- **Styling:** Tailwind utility + nilai arbitrary (`text-[15.2px]`) untuk menjaga presisi terhadap referensi; token warna/font di `@theme`.
- **Navigasi internal wajib `<Link>`** (TanStack Router) agar SPA tanpa reload; tautan eksternal pakai `<a target="_blank" rel="noopener noreferrer">`.
- **Aksesibilitas:** kontrol interaktif harus `<button>`, ikon dekoratif `aria-hidden`, gambar punya `alt` bermakna.

## Halaman

| Route | Isi |
| --- | --- |
| `/` | Hero, Welcome, About, Why Us, Layanan, Galeri, Artikel, Peta |
| `/tentang-kami` | Hero, breadcrumb, profil perusahaan |
| `/layanan` | Hero, breadcrumb, layanan, galeri |
| `/kontak` | Hero, breadcrumb, info kontak, peta |
| `/jual-beli-ac-bekas-tangerang` | Artikel AC + sidebar |
| `/jual-barang-elektronik-bekas` | Artikel elektronik + sidebar |

## Mengubah konten

| Yang diubah | Lokasi |
| --- | --- |
| Nomor telepon / WhatsApp / email / alamat / peta | `src/lib/site.ts` |
| Menu header & footer, tautan sosial | `src/content/nav.ts` |
| Kartu layanan, kartu "Mengapa Memilih Kami" | `src/content/home.ts` |
| Daftar artikel (beranda, footer, sidebar) | `src/content/articles.ts` |
| Foto galeri | `src/content/gallery.ts` + `public/images/galeri-*.jpg` |
| Teks paragraf halaman | `src/components/pages/SubPages.tsx`, `src/routes/*.tsx` |
| Warna, font, utilitas global | `src/styles.css` |

## Aset gambar

| Slot | File | Ukuran |
| --- | --- | --- |
| Hero beranda (3 slide, gambar sama) | `hero-bg.jpg` | 1024×490 (disarankan ≥2942×1408) |
| Hero Tentang/Layanan/Kontak + banner tengah beranda | `hero-kontak.jpg` | 3802×1088 |
| Logo header & footer | `logo.png` | 1057×236 (footer di-invert jadi putih) |
| Galeri (8 foto, grid 4×2) | `galeri-1.jpg` … `galeri-8.jpg` | persegi (dipotong `object-fit: cover`) |
| Kolase About (2 foto + badge) | `profil.png` | 725×764 |
| Kartu layanan | `services-ac.jpg`, `elektronik-bekas.jpg` | 3:2 |
| Kartu & hero artikel | `artikel-1.jpg`, `artikel-2.jpg` | 1000×512 |
| Ikon tab | `favicon.png` | 125×125 |
| Tombol WhatsApp mengambang | `icon-wa.png` | 51×51 |

Mengganti file dengan nama sama tidak perlu mengubah kode. Rasio aspek sebaiknya dipertahankan agar layout tidak bergeser.

## Kualitas kode

```bash
npm run check      # biome check --write src   (format + perbaikan aman)
npm run check:ci   # biome ci src              (tanpa menulis; untuk CI)
npm run lint       # biome lint src
npm run format     # biome format --write .
npx tsc --noEmit   # cek tipe
```

Aturan yang disesuaikan di `biome.json`: `suspicious.noArrayIndexKey` mati (daftar statis), lebar baris 120,
kutip tunggal, tanpa titik koma, JSX kutip ganda, `css.parser.tailwindDirectives` aktif untuk Tailwind v4.

## SEO

Semua metadata halaman dibangkitkan lewat `src/lib/seo.ts` (`seoHead`), jadi tidak ada tag yang lupa dipasang.

| Elemen | Status |
| --- | --- |
| `<title>` unik per halaman | 29–60 karakter, berakhiran nama brand |
| `meta description` unik | 145–160 karakter |
| Canonical (`rel=canonical`) | setiap halaman, absolut ke `https://www.acmakmurjaya.com` |
| `hreflang="id"` | setiap halaman |
| Open Graph | `og:type`, `og:site_name`, `og:locale`, `og:title/description/url/image` (1200×630) |
| Twitter Card | `summary_large_image` + title/description/image |
| `robots` | `index, follow, max-image-preview:large, max-snippet:-1` |
| Structured data | `LocalBusiness` + `WebSite` (global), `BreadcrumbList` (semua subhalaman), `BlogPosting` (2 artikel) |
| Heading | tepat satu `<h1>` per halaman; section lain `<h2>`/`<h3>` |
| `sitemap.xml` | 6 URL dengan `lastmod`, `changefreq`, `priority` |
| `robots.txt` | allow all + referensi sitemap |
| Gambar | `alt` deskriptif, `width`/`height` eksplisit (cegah CLS), hero `fetchPriority="high"` |
| `lang="id"` + `theme-color` | di `src/routes/__root.tsx` |

### Mengubah domain / OG image

- Domain, nama, telepon, email, dan area layanan untuk SEO ada di `src/lib/seo.ts` (`SITE_URL`, `SITE_NAME`, `SITE_*`).
- Setelah domain aktif: perbarui `SITE_URL`, `public/sitemap.xml`, dan `public/robots.txt` agar memakai domain final.
- Gambar share (`public/images/og-image.jpg`) berukuran 1200×630; ganti bila artwork berubah.

### Search Console

Tag verifikasi milik situs referensi sudah dihapus. Setelah domain tersambung:

1. Tambahkan properti `https://www.acmakmurjaya.com` di [Google Search Console](https://search.google.com/search-console).
2. Salin token verifikasi ke `meta name="google-site-verification"` (root route) atau verifikasi via DNS.
3. Kirim `https://www.acmakmurjaya.com/sitemap.xml` lewat menu **Sitemaps**.

### Yang sengaja tidak dipakai

- `meta keywords` (diabaikan mesin pencari modern).
- `meta generator` palsu (sebelumnya terwarisi dari situs referensi).
- Pencarian internal belum diindeks (fitur UI), jadi tidak ada `SearchAction` di structured data.

## Deploy

### Manual (CLI)

```bash
VERCEL=1 npx vite build
npx vercel deploy --prebuilt --prod --yes --scope automation-3d50
```

- `--scope automation-3d50` wajib; tanpa itu CLI memakai akun pribadi dan gagal `Not authorized`.
- `VERCEL=1 vite build` menulis `.vercel/output` (Build Output API). Jangan jalankan bersamaan dengan `npm run dev`.

### Repositori

Repo: `gopretstudio/ac-makmur-jaya` (private). Alur: `main` = produksi.

## Batasan yang diketahui

- Form kontak dan form komentar hanya UI (belum ada backend/email).
- Overlay pencarian belum terhubung ke indeks pencarian.
- Peta memakai embed pencarian alamat, bukan Place ID Google Business Profile. Setelah listing Google
  Business aktif, ganti `MAPS_URL` dan `MAPS_EMBED_URL` di `src/lib/site.ts` dengan tautan/Place ID resmi.
- Hero saat ini memakai sumber 1024×490 sehingga sedikit lembut di layar ≥1440px; unggah ulang resolusi lebih tinggi bila tersedia.
