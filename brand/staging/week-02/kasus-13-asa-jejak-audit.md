# Script video 60 detik: "Data berubah, siapa yang mengubah?"

Format 9:16. Narator: Pieter, orang pertama, sebagai pembangun sistem. Nada: tenang, bercerita.
Tokoh rekaan (ilustrasi kasus): Pemilik usaha dan staf kantor (ilustrasi).
Sumber kasus: repo asa-be.
Struktur: Hook, Masalah, Solusi, CTA.
Pesan: Aksi penting tercatat di log yang tidak bisa diubah atau dihapus.

| Scene | Detik | Suara | Visual dan teks layar |
|---|---|---|---|
| 1. Hook | 0-4 | Angka di sistem berubah, dan semua orang bilang bukan saya. | Tiga staf saling menunjuk di depan layar. Teks besar: "Siapa yang ubah?" |
| 2. Masalah | 4-14 | Di kantor, banyak orang bekerja di data yang sama: harga, pengaturan, dan dokumen transaksi. Satu perubahan kecil bisa berdampak besar. | Beberapa layar membuka data yang sama. Teks: "Banyak tangan, satu data" |
| 3. Masalah memuncak | 14-24 | Tanpa catatan, mencari penyebab jadi tebak-tebakan. Suasana tim pun ikut tidak enak karena saling curiga. | Pemilik membolak-balik kertas, wajah tim tegang. Teks: "Saling curiga" |
| 4. Solusi | 24-35 | Jadi di sistem yang saya bangun, setiap perubahan penting dicatat: siapa pelakunya, apa yang diubah, dan kapan. | Daftar log berisi nama, aksi, dan jam. Teks: "Siapa, apa, kapan" |
| 5. Bukti | 35-46 | Catatan itu hanya bisa ditambah. Database sendiri menolak kalau ada yang mencoba mengubah atau menghapusnya. | Tombol hapus ditekan, muncul pesan ditolak. Teks: "Tidak bisa dihapus" |
| 6. Dampak | 46-53 | Pemilik cukup membuka riwayat, lalu membahas faktanya bersama tim tanpa perlu menuduh siapa pun. | Pemilik dan staf melihat satu layar dengan tenang. Teks: "Bahas fakta" |
| 7. CTA | 53-60 | Pernah bingung siapa yang mengubah data usahamu? Ceritakan alurnya ke One Station. | Meja kantor tenang, logo One Station kecil. Teks: "Ceritakan alurmu" |

Total suara 103 kata, sekitar 2 kata per detik.

## Suara dan musik
Musik: piano dan pad hangat, tempo pelan, menegang tipis di scene 3, melega di scene 5. Volume sekitar 20% di bawah suara.

| Scene | Efek suara |
|---|---|
| 1 | Gumaman ramai |
| 2 | Ketikan bersahutan |
| 3 | Nada tegang |
| 4 | Klik catatan |
| 5 | Nada tolak pendek |
| 6 | Nada centang |
| 7 | Satu nada lembut |

## Caption Threads
Angka di sistem berubah, dan semua orang bilang bukan saya. Jadi di sistem yang saya bangun, setiap perubahan penting dicatat: siapa pelakunya, apa yang diubah, dan kapan. Pernah bingung siapa yang mengubah data usahamu? Ceritakan alurnya ke One Station.

## Catatan ketepatan
- Terverifikasi dari asa-be: aksi tulis penting dicatat ke audit_logs; trigger database memblokir UPDATE dan DELETE.
- Administrator tingkat database tetap punya akses perawatan, jadi hindari klaim "mustahil dihapus siapa pun".
- Tokoh dan angka di layar adalah ilustrasi kasus; beri label "ilustrasi kasus".
- Nama klien tidak ditampilkan. Perlu izin klien sebelum cerita diunggah.
- Tampilan layar memakai data contoh. Bila fitur belum dipakai di produksi, beri label "tampilan demo".
