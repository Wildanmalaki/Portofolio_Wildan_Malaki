# Panduan deploy ke Hostinger

## 1. Hubungkan domain

1. Masuk ke hPanel Hostinger dan buka bagian **Websites**.
2. Pilih situs yang akan dipakai, lalu hubungkan domain yang sudah dimiliki. Jika domain dikelola di tempat lain, perbarui nameserver atau DNS record mengikuti nilai yang ditampilkan Hostinger.
3. Tunggu sampai domain mengarah ke hosting. Perubahan DNS dapat memerlukan waktu sebelum berlaku.

Nama menu dapat sedikit berbeda sesuai tampilan hPanel.

## 2. Aktifkan SSL

1. Di hPanel, buka pengaturan situs lalu pilih **Security → SSL**.
2. Pilih domain dan jalankan **Install** atau **Set up SSL**.
3. Tunggu sampai status SSL aktif sebelum mengunggah situs. File `.htaccess` akan mengalihkan pengunjung ke HTTPS.

## 3. Buat hasil build

Buka terminal pada folder `web/`, lalu jalankan:

```bash
npm install
npm run build
```

Vite membuat hasil situs statis di folder `dist/`.

## 4. Unggah file ke `public_html`

1. Sebelum mengganti situs lama, simpan salinan file yang ada di `public_html`.
2. Di hPanel, buka **File Manager**, lalu masuk ke `public_html`.
3. Buka folder `dist/` di komputer dan unggah **semua isinya** ke `public_html`, bukan folder `dist` itu sendiri.
4. Pastikan file tersembunyi `.htaccess` ikut terunggah. File ini mengatur HTTPS, kompresi, cache, dan rute aplikasi.

## 5. Periksa situs

Buka domain dengan `https://`, lalu periksa navigasi, sertifikat, tautan verifikasi, dan unduhan CV.

Setelah domain final ditetapkan, gunakan URL HTTPS absolut untuk `og:image` dan tambahkan `og:url` di `index.html` agar pratinjau media sosial mengarah ke domain yang benar.
