# VYBITE — Find Your Next Craving!

Landing page Vybite dengan kode **HTML, CSS, dan JavaScript murni** (tanpa React, tanpa TypeScript, tanpa proses build). Desain, warna, animasi, bahasa **EN / ID**, preview HP interaktif, dan modal tetap **100% sama persis**, dan langsung jalan begitu di-upload ke GitHub Pages maupun dibuka di browser!

## Struktur File (Super Simpel)

```text
.
├── index.html      # Halaman utama HTML
├── style.css       # Semua gaya & animasi CSS
├── script.js       # Fitur interaktif (EN/ID, tab HP, simpan favorit, modal)
├── images/         # Semua foto makanan & logo Vybite
├── CNAME           # Custom domain (landingpage.vybite.click)
├── .nojekyll       # Agar GitHub Pages langsung membaca semua file
└── README.md       # Panduan ini
```

## Cara Upload & Deploy ke GitHub Pages (Paling Mudah)

### Cara 1 — Langsung dari branch `main` (tanpa build sama sekali)
1. Upload/push file `index.html`, `style.css`, `script.js`, folder `images/`, `CNAME`, dan `.nojekyll` ke repository GitHub (branch `main`).
2. Di GitHub, buka **Settings → Pages**.
3. Di bagian **Source**, pilih **Deploy from a branch**.
4. Pilih branch **`main`** dan folder **`/ (root)`**, lalu klik **Save**.
5. Tunggu 1–2 menit, website langsung tampil normal di `https://landingpage.vybite.click` (tanpa blank putih!).

### Cara 2 — Menggunakan GitHub Actions
Kalau di **Settings → Pages → Source** kamu pilih **GitHub Actions**, file `.github/workflows/deploy.yml` sudah siap pakai dan otomatis meng-upload file statis tanpa perlu `npm install`.

## Menjalankan di Laptop
Cukup **klik dua kali `index.html`** — langsung terbuka di browser!
