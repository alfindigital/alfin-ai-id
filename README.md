# alfin.ai.id

Repo lama beserta riwayat Git tersimpan di `Documents/porto/alfin-ai-id`. Galeri video dan katalog karya aktif kini berada di `../alfindigital-cv/data/videos.json` dan `../alfindigital-cv/data/works.json`. Generator showcase lama sengaja menolak eksekusi.

Domain ini **pengalih**, bukan situs: semua alamat `alfin.ai.id` dan `www.alfin.ai.id` dialihkan 301 langsung ke `https://alfindigital.cv/` (`/gear` langsung ke `https://gear.alfindigital.com/`). (Keputusan owner 14 Des 2026: seluruh portofolio dilebur ke `alfindigital.cv`.)

## Status

Pengalih aktif. Aturan ada di Cloudflare zona `alfin.ai.id`, fase Single Redirects (ruleset `aa29c3389bb94558897852442b0f2393`, 2 aturan). Aturan redirect jalan sebelum Worker, jadi Worker `alfin-ai-id` masih ter-deploy tapi tidak lagi menerima pengunjung. Email domain (Cloudflare Email Routing, 3 MX) tidak tersentuh.

Cek: `curl -sI https://alfin.ai.id/` harus `301` dengan `location: https://alfindigital.cv/`, dan `curl -sI https://alfin.ai.id/gear` harus `301` dengan `location: https://gear.alfindigital.com/`.

## Mengaktifkan situs lagi

1. Matikan (`enabled: false`) atau hapus 2 aturan redirect itu di dashboard Cloudflare: zona alfin.ai.id, Rules, Redirect Rules.
2. `npm run sync` (tarik daftar karya dari porto) lalu `npm run deploy`, lalu `npm run verify`.

Data toko lama (D1 `alfin-store`) tetap ada: per 1 Nov 2026 isinya 1 user dan 2 order pending, 0 lunas.

## Dependensi

`package.json` memaksa `undici` ^7.30.1 lewat `overrides` (wrangler/miniflare terbaru masih membawa 7.28.x yang rentan, Dependabot alert #3).

## Dokumen

- checkpoints/: catatan sesi
- HANDOFF.md: riwayat versi situs sebelum jadi pengalih
- LICENSE: MIT
