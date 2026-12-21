# VYBITE — Find Your Next Craving!

Landing page Vybite yang dibangun dengan **React 19**, **Vite 8**, **TypeScript**, dan **Tailwind CSS v4**. Mendukung dwibahasa (**EN / ID**) dan sudah dikonfigurasi agar siap di-deploy ke **GitHub Pages**, **Vercel**, maupun **Netlify** tanpa error path gambar.

## Struktur Folder

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml        # Workflow otomatis deploy ke GitHub Pages
├── public/
│   ├── .nojekyll             # Menonaktifkan Jekyll di GitHub Pages
│   └── assets/aistudio/      # Logo & favicon (diakses via relative path)
├── src/
│   ├── assets/
│   │   └── images/           # Foto makanan (di-bundle otomatis oleh Vite)
│   ├── components/
│   │   ├── Doodles.tsx       # Komponen FoodImage & dekorasi SVG
│   │   ├── HeroPhoneMockup.tsx # Preview aplikasi HP interaktif
│   │   ├── LandingSections.tsx # Semua section landing page & footer
│   │   ├── Modals.tsx        # Modal Get Started & detail spot kuliner
│   │   ├── Navbar.tsx        # Navigasi sticky + switch bahasa EN/ID
│   │   └── VybiteLogo.tsx    # Logo brand Vybite
│   ├── data/
│   │   ├── assets.ts         # Pusat import gambar ES module
│   │   └── translations.ts   # Seluruh konten teks EN & ID
│   ├── hooks/
│   │   └── useReveal.ts      # Hook animasi scroll reveal
│   ├── types/
│   │   └── vybite.ts         # Definisi tipe TypeScript bersama
│   ├── App.tsx               # Komponen utama aplikasi
│   ├── index.css             # Tema warna Tailwind CSS & animasi
│   └── main.tsx              # Entry point React
├── index.html                # Entry HTML utama
├── package.json              # Dependency & scripts
├── tsconfig.json             # Konfigurasi TypeScript
└── vite.config.ts            # Konfigurasi Vite (base: './')
```

## Menjalankan Secara Lokal

```bash
# 1. Install dependency
npm install

# 2. Jalankan server development
npm run dev

# 3. Cek TypeScript
npm run lint

# 4. Build untuk produksi
npm run build

# 5. Preview hasil build
npm run preview
```

## Cara Deploy ke GitHub Pages

1. Push seluruh project ini ke branch `main` di repository GitHub kamu.
2. Buka tab **Settings** → **Pages** di repository GitHub.
3. Pada bagian **Build and deployment** → **Source**, pilih **GitHub Actions**.
4. GitHub Actions otomatis menjalankan `.github/workflows/deploy.yml` (`npm install` → `npm run lint` → `npm run build` → deploy `dist/`).

## Cara Deploy ke Vercel / Netlify

- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- Tidak perlu mengisi environment variable apa pun untuk landing page ini.
