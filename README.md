# Penulis Bab Cerita — Indonesia

Generator penulis cerita berbahasa Indonesia bab per bab. Versi mandiri (tanpa Perchance) untuk GitHub Pages, lengkap dengan PWA agar bisa diinstal seperti aplikasi.

## Upload ke GitHub Pages

1. Buat repository baru di GitHub (mis. `penulis-bab-cerita`), lalu upload **semua file** dari folder ini ke root repository (boleh juga drag & drop seluruh isi zip yang sudah diekstrak).
2. Buka **Settings → Pages**.
3. Di **Build and deployment**, pilih **Deploy from a branch** → Branch: `main`, Folder: `/(root)` → **Save**.
4. Tunggu ~1 menit, lalu buka `https://<username>.github.io/<nama-repo>/`.
5. File `.nojekyll` sudah disertakan agar semua file selalu ikut terbit.

## Cara install (PWA)

- **Android (Chrome):** buka URL → menu ⋮ → **Install app / Add to Home screen**.
- **iPhone/iPad (Safari):** buka URL → tombol **Share** → **Add to Home Screen**.
- **Desktop (Chrome/Edge):** klik ikon install di samping address bar.

Ikon aplikasi: huruf **PB** dalam kotak, tersedia dalam `icons/` (192px, 512px, maskable, apple-touch-icon, favicon SVG/PNG).

## Mesin AI (penting)

Mesin bawaan **Perchance AI** dibatasi hanya untuk origin `*.perchance.org`, jadi tidak bisa dipakai dari GitHub Pages. Semua fitur lain identik dengan versi Perchance; untuk menulis, tambahkan API key sendiri:

1. Buka tab **Lainnya → 🔑 API Key AI (Provider Sendiri)**.
2. Klik **＋ Tambah API Key**, pilih provider (OpenAI, Anthropic Claude, Google Gemini, OpenRouter, Groq, DeepSeek, atau Custom OpenAI-compatible), isi key & model, lalu **Simpan Kunci**.
3. Pilih mesin tersebut di dropdown **Mesin penulis aktif** atau lewat chip 🤖 di layar Bab.

> **Privasi & biaya:** API key hanya disimpan di browser (localStorage/IndexedDB) dan tidak ikut pada Salin/Unduh Data Sinkron. Saat memakai provider eksternal, seluruh prompt cerita dan key dikirim langsung dari browser ke provider tersebut; tagihan mengikuti akun provider kamu.

## Data & sinkronisasi

Semua data cerita tersimpan otomatis di browser origin GitHub Pages ini (localStorage + IndexedDB). Storage Perchance dan GitHub Pages terpisah; untuk memindahkan data dari versi Perchance, klik **📋 Salin Data Sinkron** / **⬇️ Unduh Backup (.json)** di versi Perchance, lalu **📥 Terapkan Data Ini** / **📂 Baca File Backup** di versi GitHub Pages. API key sengaja tidak ikut, masukkan lagi manual.

## Isi paket

| File | Fungsi |
| --- | --- |
| `index.html` | Seluruh aplikasi (UI + logika, identik dengan versi Perchance) |
| `standalone.js` | Shim `root.kv` (IndexedDB lokal) & `root.generateText` |
| `manifest.webmanifest` | Manifest instalasi PWA |
| `sw.js` | Service worker (cache offline + update otomatis) |
| `icons/` | Ikon PB dalam kotak (PNG, maskable, apple-touch, SVG) |
| `.nojekyll` | Mencegah GitHub Pages memproses Jekyll |
