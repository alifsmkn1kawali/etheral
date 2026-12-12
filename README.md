# Ethereal SMP

Website statis (tanpa build, tanpa login, tanpa database). Semua konten ada di file,
jadi bisa di-host di Cloudflare Workers, Netlify, Vercel, atau GitHub Pages.

## Struktur

- `index.html`: halaman utama (Beranda, Rank, Join, Tim, Aturan) — SPA path routing
- `css/styles.css`: styling desktop/mobile
- `js/data.js`: seluruh data konten (server, rank, staff, aturan, FAQ, media, fitur)
- `js/app.js`: UI, efek suara/visual, router
- `js/expiry.js`: cek masa aktif dari Google Sheet (kendali halaman expired)
- `expired.html`: halaman yang tampil saat masa aktif habis
- `404.html`: salinan halaman untuk fallback SPA (GitHub Pages)
- `assets/etherial.jpeg`: logo server
- `assets/favicon.png`: ikon tab browser
- `assets/og-image.jpg`: gambar preview link 1200x630
- `wrangler.jsonc`: konfigurasi Cloudflare Workers (static assets + SPA fallback)
- `netlify.toml` / `vercel.json`: fallback SPA untuk hosting masing-masing

## Routing

Link bersih: `/beranda`, `/rank`, `/join`, `/tim`, `/aturan`.
Link hash lama (`#beranda`, dst.) tetap diarahkan otomatis.

Karena SPA tanpa build, server harus mengembalikan `index.html` untuk semua path:

- Netlify: `netlify.toml` sudah disediakan.
- Vercel: `vercel.json` sudah disediakan.
- Cloudflare Workers: `wrangler.jsonc` memakai `not_found_handling: single-page-application`.
- GitHub Pages: `404.html` dipakai sebagai fallback.
- Nginx/Apache: arahkan semua path ke `index.html`.

Testing lokal:

```bash
npx serve -s .
```

## Mengubah Konten

Semua teks ada di `js/data.js` (blok paling atas):

- `CFG` — nama server, IP, port Bedrock, versi
- `LINKS` — grup WhatsApp dan Discord
- `OWNER` / `KONTAK` — nama owner dan nomor WhatsApp (disandi)
- `MEDIA` — Discord, TikTok, dll.
- `RANKS` — nama, harga, benefit, warna rank
- `STAFF` — daftar tim
- `RULES` / `SANKSI` / `FAQ`
- `FEATS` — fitur server
- `ANN` — teks pengumuman berjalan

Teks halaman (judul, paragraf, label tombol) ada di `index.html`. Jika mengubah
`index.html`, salin juga ke `404.html` agar isinya sama.

## Masa Aktif Website (Google Sheet)

Masa aktif dikendalikan dari spreadsheet yang sama dengan project Faukha:

`https://docs.google.com/spreadsheets/d/1kCJIsJAzsmeLJnghkTjh3-7eLc_mp4JyQUTMgzg7DnU/edit`

Format sheet (header di baris 1):

| project | expiredAt | note |
|---|---|---|
| faukha | 2026-12-31 | opsional |
| ethereal-smp | 2027-12-31 | baris untuk website ini |

Aturan:

- `expiredAt` = tanggal terakhir website **masih aktif**. Website mati mulai H+1
  (zona waktu browser pengunjung).
- Kosongkan `expiredAt`, hapus barisnya, atau pakai nama project yang tidak ada =
  website aktif tanpa batas (fail-open, lebih baik jalan daripada salah mati).
- Kolom `project` dicocokkan tanpa peduli huruf besar/kecil, spasi, atau tanda
  hubung. `ethereal-smp`, `Ethereal SMP`, `ethereal`, dan `minecraft web2`
  semuanya dikenali sebagai baris website ini.
- Nama project dikonfigurasi di `js/expiry.js` (`CFG.project`, default
  `ethereal-smp`) dan nama sheet di `CFG.sheetName` (kosong = tab pertama).
- Perubahan tanggal langsung berlaku tanpa deploy ulang. Pengunjung yang sedang
  membuka situs akan diarahkan ke `/expired.html` saat pengecekan berikutnya.
- `expired.html` mengecek ulang sendiri: kalau sudah diperpanjang, pengunjung
  otomatis dikembalikan ke beranda.
- Kalau Google Sheet tidak bisa dihubungi, situs memakai cache terakhir di
  `localStorage`; tanpa cache, situs tetap aktif.
- Cek status di console browser: `ETHEREAL_EXPIRY`.

Catatan keamanan: pengecekan berjalan di browser, jadi tetap bisa dilewati
pengunjung teknis (mis. JavaScript dimatikan). Untuk proteksi penuh, pasang
pengecekan yang sama di server/Worker.

## Catatan

- Website sepenuhnya statis: tidak ada News, login, komentar, voting, atau Firebase.
- Nomor WhatsApp owner disimpan tersandi di `KONTAK`; jangan menulis nomor mentah.
- `og:url` dan `og:image` saat ini relatif. Setelah domain final diketahui, ganti
  dengan URL absolut agar preview WhatsApp/Facebook tampil benar.
- Worker Cloudflare di `wrangler.jsonc` bernama `ethereal-smp`. Sesuaikan
  `account_id` dan nama worker jika memakai akun/hosting lain.
