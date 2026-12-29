# alfin.ai.id · arsip Worker

Repositori ini menyimpan versi lama halaman profil yang memakai Cloudflare Workers.
Sejak 14 Desember 2026, [portofolio aktif](https://alfin.ai.id/) dikelola terpisah di Cloudflare Pages.
Perubahan di repositori ini tidak memperbarui situs tersebut.

## Periksa salinan lokal

Gunakan Node.js 22 atau lebih baru. Jalankan dari akar repositori.

```sh
node --test tools/archive.test.js
npm run build
```

Tes memeriksa tautan kontak dan memastikan generator galeri lama tetap berhenti.
Perintah build membuat ulang `dist/` dari daftar berkas di [tools/build-dist.js](tools/build-dist.js).
Simpan perubahan di berkas sumber karena isi `dist/` akan diganti.

Skrip sinkronisasi, pemeriksaan layanan lama, dan publikasi bergantung pada infrastruktur yang sudah dipensiunkan.
Jangan jalankan skrip tersebut untuk memperbarui [galeri video](https://alfin.ai.id/video/).

[Lisensi MIT](LICENSE)
