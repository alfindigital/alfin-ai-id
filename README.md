# alfin.ai.id

Repo Worker lama beserta riwayat Git tersimpan di `Documents/porto/alfin-ai-id`. Sejak 14 Des 2026 (ACC owner: domain jangka panjang yang pasti diperpanjang adalah `alfin.ai.id` dan `alfindigital.com`), **domain `https://alfin.ai.id/` menjadi rumah utama CV & portofolio** (kode sumber aktif berada di `../alfindigital-cv`, deploy Cloudflare Pages `alfindigital-cv`). Generator showcase lama di repo ini sengaja menolak eksekusi.

## Status

Domain `alfin.ai.id` & `www.alfin.ai.id` terpasang ke Cloudflare Pages proyek `alfindigital-cv` (proxied CNAME -> `alfindigital-cv.pages.dev`). Aturan Single Redirects di zona `alfin.ai.id` (ruleset `aa29c3389bb94558897852442b0f2393`, 2 aturan):
1. `/gear*` -> `301` `https://gear.alfindigital.com/`
2. `www.alfin.ai.id/*` -> `301` `https://alfin.ai.id$path`

Email domain (Cloudflare Email Routing, 3 MX + 4 TXT SPF/DKIM/DMARC) tetap utuh dan tidak tersentuh. Custom domain Worker lama `alfin-ai-id` sudah dilepas; data toko lama (D1 `alfin-store`) tetap tersimpan sebagai arsip (1 user, 2 order pending, 0 lunas).

Cek: `curl -sI https://alfin.ai.id/` harus `200`, `curl -sI https://www.alfin.ai.id/` harus `301` ke `https://alfin.ai.id/`, dan `curl -sI https://alfin.ai.id/gear` harus `301` ke `https://gear.alfindigital.com/`.

## Edit konten situs live `alfin.ai.id`

Semua perubahan konten CV, 57 karya, 42 video, dan jasa video demo dilakukan di `../alfindigital-cv` (`data/*.json`, `templates/*.tpl.html`), lalu jalankan `python tools/build.py && python tools/audit_static.py` dan deploy ke Pages `alfindigital-cv`.

## Dependensi

`package.json` memaksa `undici` ^7.30.1 lewat `overrides` (wrangler/miniflare terbaru masih membawa 7.28.x yang rentan, Dependabot alert #3).

## Dokumen

- checkpoints/: catatan sesi
- HANDOFF.md: riwayat versi situs sebelum jadi pengalih
- LICENSE: MIT
