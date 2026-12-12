# AGENTS.md — Aturan untuk sesi/AI berikutnya

Website **statis**. Tidak ada build, database, login, News, atau Firebase.
Semua konten ada di `js/data.js` dan `index.html`.

## Hal penting

1. **Commit/push ke GitHub BUKAN deploy.** Hosting memakai Cloudflare Workers.
   Perubahan tayang setelah:
   ```bash
   git push origin main
   npx wrangler deploy --message "deskripsi perubahan"
   ```
2. **Verifikasi live setelah deploy**, jangan langsung bilang selesai.
3. Nama worker ada di `wrangler.jsonc` (`ethereal-smp`). Ganti `account_id` dan
   nama worker jika memakai akun/hosting berbeda.
4. Naikkan cache-busting `?v=...` di `index.html` **dan** `404.html` setiap
   mengubah CSS/JS.
5. `404.html` adalah salinan `index.html`. Setelah mengedit satu, samakan yang lain.
6. Jangan menambahkan kembali Firebase/login/News — situs ini sengaja statis.
7. Jangan menulis nomor WhatsApp mentah; pakai `KONTAK` yang sudah disandi.
8. Setelah domain final diketahui, ganti `og:url` dan `og:image` menjadi URL absolut.
9. Masa aktif website dibaca dari Google Sheet di `js/expiry.js` (project
   `ethereal-smp`, halaman `expired.html`). Jangan hapus `expiry.js` dari
   `index.html`/`404.html`; kalau file itu berubah, naikkan `?v=`-nya.
10. Baris sheet = `project | expiredAt | note`. `expiredAt` tanggal terakhir
    aktif; kosong/baris tidak ada = aktif selamanya. Jangan mengubah project
    Faukha (`faukha`).

## Checklist minimum

```bash
node --check js/data.js
node --check js/app.js
node --check src/index.js
git add -A
git commit -m "deskripsi"
git push origin main
npx wrangler deploy --message "deskripsi"
```
