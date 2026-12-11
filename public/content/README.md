# Panduan Database Konten Website (`public/content/`)

Folder ini adalah **sumber data tunggal** untuk seluruh konten website Departemen Ilmu Bedah Saraf FK USK – RSUD dr. Zainoel Abidin.
Setiap file JSON di bawah ini terhubung langsung ke halaman atau bagian tertentu pada website.

---

## Peta File → Bagian Website

| File | Bagian Website yang Berubah |
| :--- | :--- |
| `site.json` | **Global (Semua Halaman)**: Navbar (judul, logo terang/gelap, menu navigasi), Footer, kontak sekretariat, dan badge akreditasi. |
| `home.json` | **Halaman Beranda (`/`)**: Banner judul departemen, headline & paragraf pembuka, foto utama, angka statistik, Visi & Misi, serta judul tiap seksi beranda. |
| `curriculum.json` | **Halaman Kurikulum (`/curriculum`)** & ringkasan tahapan di Beranda. |
| `divisions.json` | **Halaman Daftar Divisi (`/divisions`)**, daftar divisi di Beranda, **dan** halaman detail tiap divisi (`/divisions/detail?id=<id>`). |
| `faculty.json` | **Halaman Daftar Konsulen (`/faculty`)**, bagian *Para Ahli Departemen* di Beranda, **dan** halaman profil tiap konsulen (`/faculty/detail?slug=<slug>`). |
| `facilities.json` | **Halaman Fasilitas (`/facilities`)** & kartu fasilitas di Beranda. |
| `research.json` | **Halaman Riset & Publikasi (`/research`)** & bagian *Riset dan Inovasi* di Beranda. |
| `admission.json` | **Halaman Penerimaan PPDS (`/admission`)** & blok jadwal pendaftaran di Beranda. |

---

## Folder Template (`_templates/`)

Folder `_templates/` berisi **contoh lengkap semua kolom yang didukung** untuk setiap file JSON.
File di dalam `_templates/` **tidak ditampilkan di website** — gunakan sebagai referensi salin-tempel saat ingin mengisi data baru (misalnya menambahkan biodata/riwayat pendidikan konsulen, akreditasi, statistik, beasiswa, atau publikasi riset).

---

## Tips Pengeditan Cepat

1. **Menyembunyikan Bagian Tertentu**:
   - Kosongkan array (`[]`) untuk menyembunyikan daftar (contoh: `stats: []` di `home.json`, `items: []` di `research.json`, `fundingOptions: []` di `admission.json`, atau `publications: []` pada profil konsulen).
   - Isi `null` atau `""` untuk menyembunyikan objek/teks opsional (contoh: `"accreditation": null` di `site.json`, atau `"image": ""` di `home.json`).
2. **Menambahkan Gambar / Foto**:
   - Simpan file gambar di folder `public/images/` lalu tulis path seperti `"/images/nama-foto.jpeg"`, **atau** gunakan tautan gambar eksternal `https://...`.
   - Jika path kosong atau gambar gagal dimuat, website otomatis menampilkan gambar bawaan dari `public/images/defaults/`.
3. **Menambah Konsulen atau Divisi Baru**:
   - Cukup tambahkan satu objek baru di dalam `"items": [...]` pada `faculty.json` atau `divisions.json` dengan `slug`/`id` unik (huruf kecil & tanda hubung, contoh `"dr-nama-baru"`). Tidak perlu mengedit file lain.
