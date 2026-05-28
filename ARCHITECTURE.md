# 🏗️ Arsitektur Company Profile Ikodio

## Daftar Isi

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Struktur Folder](#struktur-folder)
- [Alur Aplikasi](#alur-aplikasi)
- [Penjelasan Tiap Layer](#penjelasan-tiap-layer)
  - [1. Types](#1-types)
  - [2. Data](#2-data)
  - [3. Hooks](#3-hooks)
  - [4. Components UI](#4-components-ui)
  - [5. Components Sections](#5-components-sections)
  - [6. Components Layout](#6-components-layout)
- [Panduan Modifikasi](#panduan-modifikasi)
- [Error Handling](#error-handling)
- [Konvensi Kode](#konvensi-kode)

---

## Overview

Website ini adalah **single-page company profile** untuk Ikodio. Semua konten ada di satu halaman yang bisa di-scroll, dengan navigasi smooth-scroll antar section.

Arsitekturnya mengikuti prinsip **separation of concerns**:

```
Data (apa yang ditampilkan)
  ↓
Types (bentuk datanya apa)
  ↓
Hooks (logikanya gimana)
  ↓
UI Components (tampilan kecil/reusable)
  ↓
Section Components (gabungan UI jadi 1 section)
  ↓
Page (susunan semua section)
```

---

## Tech Stack

| Teknologi | Versi | Fungsi |
|-----------|-------|--------|
| Next.js | 16.0.10 | Framework React (App Router) |
| React | 19.2.1 | Library UI |
| TypeScript | ^5 | Type safety |
| Tailwind CSS | ^4 | Styling |
| Geist Font | - | Typography |

---

## Struktur Folder

```
app/
│
├── page.tsx                          ← Homepage (compose semua section)
├── layout.tsx                        ← Root layout (Navbar, Footer, Loading, dll)
├── globals.css                       ← Global styles & animasi
│
├── types/                            ← TypeScript type definitions
│   └── index.ts                      ← Semua interface/type
│
├── data/                             ← Data statis (konten website)
│   ├── nav-items.ts                  ← Menu navigasi
│   ├── leaders.ts                    ← Data tim leadership
│   ├── projects.ts                   ← Data portfolio (37 project)
│   ├── products.ts                   ← Data produk (Bug Bounty, Stock Prediction)
│   ├── stats.ts                      ← Statistik perusahaan
│   ├── values.ts                     ← Nilai-nilai perusahaan
│   ├── contact-info.ts               ← Info kontak (email, phone, address)
│   └── company-text.ts               ← Teks narasi (story, vision)
│
├── hooks/                            ← Custom hooks (logic)
│   ├── useContactForm.ts             ← State & logic form kontak
│   └── usePagination.ts              ← Logic pagination portfolio
│
├── components/
│   ├── ui/                           ← Komponen kecil reusable
│   │   ├── SectionHeader.tsx         ← Header section (judul + subtitle)
│   │   ├── StatCard.tsx              ← Card statistik
│   │   ├── ValueCard.tsx             ← Card nilai perusahaan
│   │   ├── LeaderCard.tsx            ← Card anggota tim
│   │   ├── ProjectCard.tsx           ← Card project portfolio
│   │   ├── ProductShowcase.tsx       ← Card produk (themed)
│   │   ├── ContactForm.tsx           ← Form kontak lengkap
│   │   ├── ContactInfoCard.tsx       ← Card info kontak
│   │   └── PaginationControls.tsx    ← Tombol navigasi halaman
│   │
│   ├── sections/                     ← Section homepage
│   │   ├── HeroSection.tsx           ← "LIMITLESS INNOVATION"
│   │   ├── AboutSection.tsx          ← Tentang perusahaan
│   │   ├── ProductSection.tsx        ← Showcase produk
│   │   ├── LeadershipSection.tsx     ← Tim & visi
│   │   ├── PortfolioSection.tsx      ← Grid project + pagination
│   │   └── ContactSection.tsx        ← Form + info kontak
│   │
│   ├── Navbar.tsx                    ← Navigasi (data-driven)
│   ├── Footer.tsx                    ← Footer
│   ├── ScrollReveal.tsx              ← Animasi scroll reveal
│   ├── AnimatedBackground.tsx        ← Partikel background
│   ├── LoadingScreen.tsx             ← Splash screen awal
│   └── LayoutClient.tsx              ← Client boundary wrapper
│
├── privacy-policy/page.tsx           ← Halaman privacy policy
└── terms-conditions/page.tsx         ← Halaman terms & conditions
```

---

## Alur Aplikasi

```
User buka website
      │
      ▼
┌─────────────────┐
│  LoadingScreen   │  ← Animasi: IKODIO → Limitless Innovation → fade out
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   layout.tsx     │  ← Membungkus semua: Navbar + AnimatedBackground + children + Footer
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│    page.tsx      │  ← Compose semua section:
│                  │
│  ┌─ HeroSection ─────────────────┐
│  │  "LIMITLESS INNOVATION"       │
│  │  Tombol: View Our Work        │──→ scroll ke #portfolio
│  │  Tombol: Get in Touch         │──→ scroll ke #contact
│  └───────────────────────────────┘
│              ↓ scroll
│  ┌─ AboutSection ────────────────┐
│  │  Our Story + Stats + Values   │
│  └───────────────────────────────┘
│              ↓ scroll
│  ┌─ ProductSection ──────────────┐
│  │  Bug Bounty + Stock Prediction│
│  └───────────────────────────────┘
│              ↓ scroll
│  ┌─ LeadershipSection ───────────┐
│  │  3 Leader Cards + Vision      │
│  └───────────────────────────────┘
│              ↓ scroll
│  ┌─ PortfolioSection ────────────┐
│  │  9 Project/page + Pagination  │
│  └───────────────────────────────┘
│              ↓ scroll
│  ┌─ ContactSection ──────────────┐
│  │  Form + Email/Phone/Address   │
│  └───────────────────────────────┘
└─────────────────┘
         │
         ▼
┌─────────────────┐
│    Footer        │  ← Link ke Privacy Policy & Terms
└─────────────────┘
```

**Navigasi:** Navbar menggunakan `scrollToSection()` yang scroll halus ke section berdasarkan `id`. Menu items dibaca dari `data/nav-items.ts`.

---

## Penjelasan Tiap Layer

### 1. Types

**Lokasi:** `app/types/index.ts`

Berisi semua TypeScript interface yang dipakai di seluruh aplikasi. Ini adalah **kontrak** antara data dan komponen.

```typescript
// Contoh
interface Leader {
  name: string;
  position: string;
  bio: string;
  image: string;
}
```

**Kenapa penting:**
- Kalau ada typo (misal `positon` bukan `position`), TypeScript langsung kasih error merah
- IDE bisa auto-complete nama field
- Developer baru bisa langsung paham bentuk datanya tanpa baca kode

**Kapan edit:**
- Saat menambah/mengubah field pada data (misal: tambah field `linkedin` di Leader)

---

### 2. Data

**Lokasi:** `app/data/`

Berisi **semua konten statis** website. Ini adalah satu-satunya tempat untuk mengubah data yang ditampilkan.

| File | Isi |
|------|-----|
| `nav-items.ts` | Menu navigasi (label + sectionId) |
| `leaders.ts` | Nama, posisi, bio, foto tim |
| `projects.ts` | 37 project portfolio |
| `products.ts` | Produk + statistik + link |
| `stats.ts` | Angka statistik (5+ Years, 70+ Projects, dll) |
| `values.ts` | Nilai perusahaan (Innovation, Excellence, dll) |
| `contact-info.ts` | Email, phone, address |
| `company-text.ts` | Paragraf story + vision statement |

**Aturan:**
- Setiap file mengimpor type dari `types/index.ts`
- Data di-export sebagai `const` array/object
- **Jangan** taruh JSX atau logika di sini — murni data saja

---

### 3. Hooks

**Lokasi:** `app/hooks/`

Berisi **logika bisnis** yang dipisahkan dari tampilan.

#### `useContactForm.ts`

Mengelola semua logic form kontak:
- State form (name, email, subject, message)
- `handleChange` — update field saat user mengetik
- `handleSubmit` — proses kirim form (sekarang console.log, nanti bisa diganti API)
- `isSubmitting` — loading state saat mengirim
- `isSuccess` — flag sukses setelah kirim
- `error` — pesan error kalau gagal
- `reset` — reset form ke awal

**Cara pakai:**
```tsx
const { formData, handleChange, handleSubmit, isSubmitting, error } = useContactForm();
```

#### `usePagination.ts`

Mengelola logic pagination generic:
- `page` — halaman saat ini
- `pageCount` — total halaman
- `canPrev` / `canNext` — bisa ke halaman sebelum/sesudah
- `prev()` / `next()` — pindah halaman
- `startIndex` / `endIndex` — range data untuk halaman ini

**Cara pakai:**
```tsx
const { page, pageCount, canPrev, canNext, prev, next, startIndex, endIndex } =
  usePagination({ totalItems: 37, itemsPerPage: 9 });

const visibleItems = projects.slice(startIndex, endIndex);
```

---

### 4. Components UI

**Lokasi:** `app/components/ui/`

Komponen kecil yang **reusable** — bisa dipakai dimana saja.

| Komponen | Props | Fungsi |
|----------|-------|--------|
| `SectionHeader` | `title`, `highlight?`, `subtitle?` | Heading besar tiap section |
| `StatCard` | `stat: Stat` | Card angka statistik |
| `ValueCard` | `value: CompanyValue` | Card nilai perusahaan |
| `LeaderCard` | `leader: Leader`, `index` | Card anggota tim |
| `ProjectCard` | `project: Project` | Card project portfolio |
| `ProductShowcase` | `product: Product` | Card showcase produk (themed) |
| `ContactForm` | - (pakai hook internal) | Form kontak lengkap |
| `ContactInfoCard` | `info: ContactInfo` | Card info kontak |
| `PaginationControls` | `page`, `pageCount`, `onPrev`, `onNext`, dll | Tombol prev/next |

**Aturan:**
- Setiap komponen terima data via **props**
- Tidak boleh fetch data sendiri — data datang dari parent
- Styling pakai Tailwind CSS

---

### 5. Components Sections

**Lokasi:** `app/components/sections/`

Komponen besar yang merepresentasikan **1 section penuh** di homepage. Masing-masing:
- Import data dari `data/`
- Import komponen dari `ui/`
- Menggabungkan semuanya jadi 1 blok section

| Section | Data yang dipakai | UI yang dipakai |
|---------|-------------------|-----------------|
| `HeroSection` | - (hardcoded, karena unik) | - |
| `AboutSection` | `stats`, `values`, `companyStory` | `SectionHeader`, `StatCard`, `ValueCard` |
| `ProductSection` | `products` | `SectionHeader`, `ProductShowcase` |
| `LeadershipSection` | `leaders`, `visionStatement` | `SectionHeader`, `LeaderCard` |
| `PortfolioSection` | `projects` | `SectionHeader`, `ProjectCard`, `PaginationControls` |
| `ContactSection` | `contactInfo` | `SectionHeader`, `ContactForm`, `ContactInfoCard` |

---

### 6. Components Layout

Komponen global yang membungkus seluruh halaman:

| Komponen | Fungsi |
|----------|--------|
| `Navbar.tsx` | Navigasi fixed di atas, data-driven dari `nav-items.ts` |
| `Footer.tsx` | Footer dengan link legal |
| `LoadingScreen.tsx` | Splash screen animasi (muncul 1x per session) |
| `AnimatedBackground.tsx` | Partikel canvas di background |
| `ScrollReveal.tsx` | Wrapper animasi fade-in saat scroll |
| `LayoutClient.tsx` | Client boundary wrapper |

---

## Panduan Modifikasi

### ➕ Tambah Project Portfolio Baru

Edit **`app/data/projects.ts`** saja:

```typescript
// Tambahkan di array projects
{ title: 'Nama Project Baru', area: 'Cyber Security', category: 'Service', year: '2025' },
```

Selesai. Pagination otomatis menyesuaikan.

---

### ➕ Tambah Anggota Tim

1. Taruh foto di **`public/leadership/nama.png`**
2. Edit **`app/data/leaders.ts`**:

```typescript
{
  name: 'Nama Lengkap',
  position: 'Job Title',
  bio: 'Deskripsi singkat',
  image: '/leadership/nama.png',
},
```

Grid otomatis menyesuaikan (2 kolom → 3 kolom → 4 kolom, tergantung jumlah).

---

### ➕ Tambah Produk Baru

Edit **`app/data/products.ts`**:

```typescript
{
  name: 'IKODIO NAMA PRODUK',
  tagLine: 'Nama Produk',
  description: 'Deskripsi produk...',
  badge: 'New Product',
  link: 'http://produk.ikodio.com/',
  colorScheme: 'blue',       // 'blue' atau 'green'
  stats: [
    { value: '99%', label: 'Accuracy' },
    { value: 'Real-time', label: 'Processing' },
    { value: '1M+', label: 'Users' },
  ],
},
```

**Mau warna baru selain blue/green?** Edit `COLORS` di `app/components/ui/ProductShowcase.tsx` dan tambahkan key baru (misal `'purple'`), lalu update type `Product.colorScheme` di `app/types/index.ts`.

---

### ➕ Tambah Menu Navigasi

Edit **`app/data/nav-items.ts`**:

```typescript
{ label: 'Services', sectionId: 'services' },
```

Pastikan ada section dengan `id="services"` di homepage.

---

### ✏️ Ubah Statistik Perusahaan

Edit **`app/data/stats.ts`**:

```typescript
{ value: '10+', label: 'Years Experience' },  // ubah dari 5+ ke 10+
```

---

### ✏️ Ubah Info Kontak

Edit **`app/data/contact-info.ts`**:

```typescript
{ title: 'Email', content: 'newemail@ikodio.com' },
```

---

### ✏️ Ubah Tampilan Card

Edit file yang sesuai di **`app/components/ui/`**. Misalnya mau ubah style card project → edit `ProjectCard.tsx`. Perubahan otomatis berlaku di semua tempat yang pakai komponen itu.

---

### ➕ Tambah Section Baru di Homepage

1. Buat file baru di `app/components/sections/NamaSection.tsx`
2. Import dan tambahkan di `app/page.tsx`:

```tsx
import NamaSection from './components/sections/NamaSection';

export default function Home() {
  return (
    <div className="relative">
      <HeroSection />
      <AboutSection />
      <NamaSection />        {/* ← tambahkan di posisi yang diinginkan */}
      <ProductSection />
      {/* ... */}
    </div>
  );
}
```

3. Tambahkan menu di `app/data/nav-items.ts` jika perlu.

---

## Error Handling

### Dimana Error Handling Berada

| Jenis Error | Ditangani Di | Cara Kerja |
|-------------|--------------|------------|
| Form submit gagal | `hooks/useContactForm.ts` | try-catch → set `error` state → tampil pesan merah di form |
| Form berhasil | `hooks/useContactForm.ts` | set `isSuccess` → tampil pesan hijau, form di-reset |
| Pagination out of range | `hooks/usePagination.ts` | `safePage = Math.min(page, pageCount - 1)` → otomatis clamp |
| Section tidak ditemukan saat scroll | `Navbar.tsx` | `if (element)` check → tidak crash kalau section-id tidak ada |
| Tipe data salah | `types/index.ts` | TypeScript compile error → ketahuan sebelum deploy |

### Cara Menambah Error Handling

#### 1. Form Kontak — Integrasikan dengan API

Edit **`app/hooks/useContactForm.ts`**, ganti bagian TODO:

```typescript
// Sebelum (placeholder):
console.log('Form submitted:', formData);
await new Promise((resolve) => setTimeout(resolve, 600));

// Sesudah (contoh integrasi API):
const response = await fetch('/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData),
});

if (!response.ok) {
  throw new Error('Gagal mengirim pesan. Silakan coba lagi.');
}
```

Error otomatis ditangkap oleh try-catch yang sudah ada dan ditampilkan di UI.

#### 2. Loading State Produk / Data Dinamis

Kalau kedepannya data diambil dari API (bukan file statis), tambahkan loading & error state di section yang bersangkutan:

```tsx
// Contoh di section
const [data, setData] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
  fetch('/api/projects')
    .then(res => res.json())
    .then(setData)
    .catch(err => setError(err.message))
    .finally(() => setLoading(false));
}, []);

if (loading) return <LoadingSkeleton />;
if (error) return <ErrorMessage message={error} />;
```

#### 3. Image Error Handling

Kalau foto leader/produk gagal dimuat, tambahkan fallback di `LeaderCard.tsx`:

```tsx
<img
  src={leader.image}
  alt={leader.name}
  onError={(e) => {
    e.currentTarget.src = '/fallback-avatar.png';
  }}
  className="..."
/>
```

---

## Konvensi Kode

### Penamaan File

| Tipe | Format | Contoh |
|------|--------|--------|
| Komponen | PascalCase | `LeaderCard.tsx` |
| Data | kebab-case | `nav-items.ts` |
| Hook | camelCase dengan prefix `use` | `useContactForm.ts` |
| Type | PascalCase | di dalam `index.ts` |

### Aturan Umum

1. **Data di `data/`** — Jangan hardcode data di komponen
2. **Logic di `hooks/`** — Jangan taruh business logic di komponen UI
3. **UI di `components/ui/`** — Komponen kecil, reusable, terima props
4. **Section di `components/sections/`** — Compose UI + data, 1 section = 1 file
5. **Type semua data** — Jangan pakai `any`, selalu definisikan di `types/`
6. **`'use client'`** — Hanya tambahkan di komponen yang butuh interaktivitas (state, event handler, hooks)

### Alur Dependency

```
types/        ← tidak import apapun dari app
data/         ← import dari types/ saja
hooks/        ← import dari types/ saja
ui/           ← import dari types/ dan hooks/
sections/     ← import dari data/, ui/, hooks/, dan komponen layout
page.tsx      ← import dari sections/ saja
```

**Jangan buat circular dependency.** Data tidak boleh import dari komponen. Komponen UI tidak boleh import dari section.

---

## Quick Reference

```
Mau ubah DATA      → edit file di app/data/
Mau ubah TAMPILAN  → edit file di app/components/ui/
Mau ubah LOGIC     → edit file di app/hooks/
Mau ubah STRUKTUR  → edit file di app/components/sections/ dan app/page.tsx
Mau tambah TYPE    → edit app/types/index.ts
```
