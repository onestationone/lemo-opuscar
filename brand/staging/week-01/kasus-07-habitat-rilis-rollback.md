# Script video 60 detik: "Rilis website salah, tanpa deg-degan"

Format 9:16. Narator: Pieter, orang pertama, sebagai pembangun sistem. Nada: tenang, bercerita.
Tokoh rekaan (ilustrasi kasus): Pemilik toko ubin dan pengembang (ilustrasi).
Sumber kasus: repo habitat.
Struktur: Hook, Masalah, Solusi, CTA.
Pesan: Rilis diperiksa setelah aktif dan otomatis dipulihkan ke versi sebelumnya bila gagal, dengan cadangan setiap malam.

| Scene | Detik | Suara | Visual dan teks layar |
|---|---|---|---|
| 1. Hook | 0-4 | Rilis website salah, dan pelanggan sudah membuka halamannya. | Pengunjung membuka katalog ubin di ponsel dan melihat halaman error. Teks besar: "Rilis gagal, pelanggan melihat" |
| 2. Masalah | 4-14 | Setiap kali website diperbarui, ada risiko versi baru gagal jalan. Pengunjung melihat halaman error, sampai ada yang sadar dan memperbaikinya. | Pengembang menekan Deploy, halaman error muncul, jam berputar. Teks: "Versi baru bisa gagal" |
| 3. Masalah memuncak | 14-24 | Perbaikan biasanya dilakukan buru-buru, dan siapa pun yang sedang bertugas harus turun tangan. | Pengembang bergegas di malam hari membuka terminal. Teks: "Perbaikan buru-buru" |
| 4. Solusi | 24-35 | Jadi pada website katalog produk ini, setiap push ke cabang utama membangun rilis, menyiapkan server, lalu mengunggahnya lewat satu alur otomatis. | Alur otomatis di layar: Build, Siapkan server, Unggah. Teks: "Satu alur otomatis" |
| 5. Bukti | 35-46 | Setelah rilis diaktifkan, sistem memeriksa kesehatannya. Kalau gagal, versi sebelumnya otomatis dipulihkan tanpa menunggu orang turun tangan. | Pemeriksaan kesehatan berwarna merah, panah kembali ke versi sebelumnya yang hijau. Teks: "Gagal, kembali otomatis" |
| 6. Dampak | 46-53 | Ada juga cadangan database dan gambar produk setiap malam, jadi data dan katalog tetap aman. | Jam malam, ikon database dan folder gambar disalin ke brankas. Teks: "Cadangan setiap malam" |
| 7. CTA | 53-60 | Mau websitemu dirilis tanpa deg-degan? Ceritakan kebutuhanmu ke One Station. | Katalog ubin tampil rapi di ponsel, logo One Station kecil di pojok bawah. Teks: "Ceritakan kebutuhanmu" |

Total suara 104 kata, sekitar 2 kata per detik.

## Suara dan musik
Musik: piano dan pad hangat, tempo pelan, menegang tipis di scene 3, melega di scene 5. Volume sekitar 20% di bawah suara.

| Scene | Efek suara |
|---|---|
| 1 | Notifikasi error |
| 2 | Jam berdetik |
| 3 | Ketukan keyboard cepat |
| 4 | Klik tahap berjalan |
| 5 | Nada gagal lalu putar balik lembut |
| 6 | Nada centang malam |
| 7 | Satu nada lembut |

## Caption Threads
Rilis website salah, dan pelanggan sudah membuka halamannya. Jadi pada website katalog produk ini, setiap push ke cabang utama membangun rilis, menyiapkan server, lalu mengunggahnya lewat satu alur otomatis. Mau websitemu dirilis tanpa deg-degan? Ceritakan kebutuhanmu ke One Station.

## Catatan ketepatan
- Terverifikasi dari README Habitat Tile: push ke main menjalankan deploy GitHub Actions (build, setup server, migrasi, unggah rilis, ganti rilis dengan health check dan rollback otomatis); ada timer cadangan malam dan cadangan folder uploads bersama volume database.
- Nama Habitat Tile sengaja tidak disebut di suara. Perlu izin klien bila ditampilkan.
- Perlu dicek ulang: deploy memerlukan persetujuan manual jika fitur Required reviewers diaktifkan di GitHub, dan README menyebut pengaturan itu tidak bisa diatur dari kode.
- Pemilik dan pengembang adalah ilustrasi kasus.
- Nama klien tidak ditampilkan di layar. Perlu izin klien sebelum cerita diunggah.
- CTA sengaja lembut (mengajak bercerita, tanpa harga atau ajakan beli).
- Tampilan layar memakai data contoh. Bila fitur belum dipakai di produksi, beri label "tampilan demo".
