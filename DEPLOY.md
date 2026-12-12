# Deploy & Update — Ethereal SMP

Website statis. Tidak ada build, install package, database, login, atau Firebase.
Cukup unggah file ke hosting.

## Struktur deploy

| Item | Nilai |
|---|---|
| Worker | `ethereal-smp` (lihat `wrangler.jsonc`) |
| Entry worker | `src/index.js` (hanya meneruskan ke static assets) |
| Aset | seluruh root folder |
| SPA fallback | `not_found_handling: single-page-application` |

## Deploy Cloudflare Workers

```bash
git add -A
git commit -m "update konten"
git push origin main
npx wrangler deploy --message "update konten"
```

Sesuaikan `name` dan `account_id` di `wrangler.jsonc` jika memakai akun lain.

## Hosting lain

- **Netlify**: publish folder `.`, redirect SPA sudah ada di `netlify.toml`.
- **Vercel**: `vercel.json` sudah mengarahkan semua path ke `index.html`.
- **GitHub Pages**: `404.html` dipakai sebagai fallback; unggah seluruh isi folder.
- **Nginx/Apache**: arahkan semua path ke `index.html`.

## Update konten

1. Edit `js/data.js` (server, rank, staff, aturan, FAQ, media, fitur).
2. Edit `index.html` untuk judul/paragraf/label tombol.
3. Salin `index.html` ke `404.html` agar sama.
4. Naikkan `?v=` pada CSS/JS di kedua file.
5. Cek sintaks:
   ```bash
   node --check js/data.js
   node --check js/app.js
   node --check src/index.js
   ```
6. Deploy lalu buka situs dan cek halaman Beranda, Rank, Join, Tim, Aturan.

## Deploy statis lewat ZIP

`ethereal-smp-static.zip` berisi hanya file yang perlu tayang:

```
index.html 404.html expired.html _redirects .htaccess
css/styles.css
js/data.js js/app.js js/expiry.js
assets/etherial.jpeg assets/favicon.png assets/og-image.jpg
```

Langkah:

1. Ekstrak ZIP ke **root web** (`public_html`, `htdocs`, atau folder domain).
   Path aset memakai `/css/...`, `/js/...`, jadi situs harus di root domain,
   bukan subfolder seperti `/ethereal/`.
2. `_redirects` dipakai Netlify/Cloudflare Pages; `.htaccess` dipakai
   Apache/cPanel. Keduanya membuat `/beranda`, `/rank`, dst. tetap membuka
   `index.html` (fallback SPA). Di hosting lain, aktifkan fallback ke
   `index.html` secara manual.
3. Buka `https://domain-kamu/` lalu cek kelima halaman.
4. Setelah ZIP diunggah, perubahan konten berikutnya bisa diedit langsung di
   hosting (`js/data.js`, `js/expiry.js`, `index.html`). Jangan lupa salin
   `index.html` ke `404.html`.

Membuat ulang ZIP: salin file di daftar atas (struktur folder dipertahankan),
lalu kompres dengan `/` sebagai pemisah path.

## Masa aktif website

Sumber: Google Sheet `1kCJIsJAzsmeLJnghkTjh3-7eLc_mp4JyQUTMgzg7DnU`,
tab pertama, header `project | expiredAt | note`.

Tambahkan SATU baris baru di sheet untuk website ini (owner yang mengisi,
karena situs tidak punya akses tulis ke spreadsheet):

| project | expiredAt | note |
|---|---|---|
| ethereal-smp | 2027-12-31 | Ethereal SMP |

- Selama baris itu belum ada, website tetap aktif (fail-open).
- Kolom `project` bebas gaya penulisan: `ethereal-smp`, `Ethereal SMP`,
  `ethereal`, atau `minecraft web2` semuanya dikenali sebagai baris ini.
- Website aktif pada tanggal `expiredAt`, mati mulai H+1.
- Kosongkan tanggal / hapus baris = aktif tanpa batas.
- Perubahan langsung terasa, tidak perlu deploy.
- Halaman expired: `/expired.html`; logika: `js/expiry.js`.
- Cek di console browser: `ETHEREAL_EXPIRY`.
- Kalau sheet tidak bisa diakses, situs memakai cache `localStorage`; tanpa
  cache tetap aktif. Jadi pastikan sheet tetap bisa dibaca publik (minimal
  "Anyone with the link can view").

Setelah mengubah `js/expiry.js`, naikkan `?v=expiry.js` di `index.html` dan
`404.html`.

## Setelah domain final

Ganti di `index.html` dan `404.html`:

- `og:url` → `https://domain-kamu/`
- `og:image`, `og:image:secure_url`, `twitter:image` → URL absolut
  `https://domain-kamu/assets/og-image.jpg`

Preview WhatsApp/Facebook membutuhkan URL absolut.

## Error umum

| Gejala | Penyebab | Solusi |
|---|---|---|
| Halaman dalam 404 | Server tidak punya fallback SPA | Aktifkan `netlify.toml` / `vercel.json` / `not_found_handling` |
| CSS/JS lama masih muncul | Cache browser | Naikkan `?v=` lalu deploy |
| Preview link tanpa gambar | `og:image` masih relatif | Pakai URL absolut |
| `workerd-windows-64 could not be found` | Paket platform wrangler | Pasang paket platform sesuai versi workerd |
