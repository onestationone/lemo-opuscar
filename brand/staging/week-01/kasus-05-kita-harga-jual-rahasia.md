# Script video 60 detik: "Siapa yang boleh tahu untung proyekmu?"

Format 9:16. Narator: Pieter, orang pertama, sebagai pembangun sistem. Nada: tenang, bercerita.
Tokoh rekaan (ilustrasi kasus): Budi, estimator proyek interior, dan pemilik usaha (ilustrasi).
Sumber kasus: repo kita-be.
Struktur: Hook, Masalah, Solusi, CTA.
Pesan: Estimator melihat biaya pokok, sedangkan margin, harga jual, penawaran, dan laba hanya terlihat oleh pemilik.

| Scene | Detik | Suara | Visual dan teks layar |
|---|---|---|---|
| 1. Hook | 0-4 | Siapa saja yang boleh tahu berapa untung proyekmu? | Dokumen RAB di layar dengan satu kolom angka tertutup bayangan. Teks besar: "Untung proyek, siapa yang tahu?" |
| 2. Masalah | 4-14 | Dalam proyek interior, tim menyusun RAB. Estimator perlu melihat biaya pokok, sedangkan margin dan harga jual hanya untuk pemilik. | Budi mengisi RAB berisi daftar material dan biaya. Pemilik di meja lain memegang penawaran. Teks: "RAB: biaya pokok" |
| 3. Masalah memuncak | 14-24 | Kalau semua angka tampil di semua layar, harga jual bisa bocor ke tim yang tidak perlu tahu. | Satu layar menampilkan semua kolom, panah angka menyebar ke banyak orang. Teks: "Semua angka, semua layar" |
| 4. Solusi | 24-35 | Jadi di sistem yang saya bangun, estimator melihat HPP di RAB, tetapi margin, harga jual, penawaran, dan laba hanya terlihat oleh pemilik. | Dua layar berdampingan: layar Budi hanya HPP, layar pemilik menampilkan margin, harga jual, penawaran, laba. Teks: "Peran menentukan tampilan" |
| 5. Bukti | 35-46 | Angka sensitif disaring sebelum data dikirim ke layar peran lain. Penawaran pun hanya bisa dibuat pemilik. | Data mengalir ke layar Budi dan kolom margin tersaring di tengah jalan. Penawaran hanya terbuka dari akun pemilik. Teks: "Disaring sebelum dikirim" |
| 6. Dampak | 46-53 | Tim bekerja dengan data yang cukup untuk tugasnya, dan angka untung tetap rahasia. | Budi menyelesaikan RAB dengan tenang, pemilik menutup laptop. Teks: "Cukup untuk tugas" |
| 7. CTA | 53-60 | Ada data usaha yang tidak semua orang boleh lihat? Ceritakan alurnya ke One Station. | Meja kerja studio interior, logo One Station kecil di pojok bawah. Teks: "Ceritakan alurmu" |

Total suara 109 kata, sekitar 2 kata per detik.

## Suara dan musik
Musik: piano dan pad hangat, tempo pelan, menegang tipis di scene 3, melega di scene 5. Volume sekitar 20% di bawah suara.

| Scene | Efek suara |
|---|---|
| 1 | Kertas digeser |
| 2 | Ketukan keyboard |
| 3 | Banyak notifikasi kecil |
| 4 | Klik berganti layar |
| 5 | Saringan berdesis halus |
| 6 | Laptop ditutup pelan |
| 7 | Satu nada lembut |

## Caption Threads
Siapa saja yang boleh tahu berapa untung proyekmu? Jadi di sistem yang saya bangun, estimator melihat HPP di RAB, tetapi margin, harga jual, penawaran, dan laba hanya terlihat oleh pemilik. Ada data usaha yang tidak semua orang boleh lihat? Ceritakan alurnya ke One Station.

## Catatan ketepatan
- Terverifikasi dari README kita-be (aturan bisnis Project KITA): estimator boleh input dan melihat HPP di RAB; margin, harga jual, quotation, dan profit disembunyikan dari peran non-pemilik secara bawaan; quotation hanya untuk pemilik; arsitektur memakai Resources untuk menyaring field sensitif.
- README menyebut RBAC dapat diatur, jadi aturan bawaan bisa berubah per klien. Beri catatan "secara bawaan" di caption.
- Perlu dicek ulang: apakah penyaringan sudah diterapkan di semua endpoint, bukan hanya arah rancangan README.
- Budi dan pemilik adalah ilustrasi kasus.
- Nama klien tidak ditampilkan di layar. Perlu izin klien sebelum cerita diunggah.
- CTA sengaja lembut (mengajak bercerita, tanpa harga atau ajakan beli).
- Tampilan layar memakai data contoh. Bila fitur belum dipakai di produksi, beri label "tampilan demo".
