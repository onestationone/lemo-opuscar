# Script video 60 detik: "Impor Excel, satu baris salah"

Format 9:16. Narator: Pieter, orang pertama, sebagai pembangun sistem. Nada: tenang, bercerita.
Tokoh rekaan (ilustrasi kasus): Staf admin gudang (ilustrasi).
Sumber kasus: repo asa-be.
Struktur: Hook, Masalah, Solusi, CTA.
Pesan: File impor diperiksa dulu, dan satu baris yang salah membuat seluruh file ditolak sehingga data tidak masuk setengah.

| Scene | Detik | Suara | Visual dan teks layar |
|---|---|---|---|
| 1. Hook | 0-4 | Impor ratusan produk, satu baris salah. Sisanya masuk? | Berkas Excel diunggah, satu sel merah di tengah daftar. Teks besar: "Masuk setengah?" |
| 2. Masalah | 4-14 | Memindahkan daftar produk dari Excel ke sistem memang menghemat waktu. Tapi file buatan manusia hampir selalu punya salah ketik. | Admin menyeret file Excel ke layar unggah. Teks: "Salah ketik itu biasa" |
| 3. Masalah memuncak | 14-24 | Kalau sebagian baris masuk dan sebagian gagal, staf harus mencocokkan satu per satu, dan data bisa jadi dobel saat diunggah ulang. | Dua daftar dibandingkan dengan stabilo. Teks: "Masuk setengah, bingung" |
| 4. Solusi | 24-35 | Jadi di sistem yang saya bangun, file bisa diperiksa dulu tanpa menyimpan apa pun. Baris yang bermasalah ditunjukkan sebelum diimpor. | Tombol Periksa dulu, muncul daftar baris bermasalah. Teks: "Periksa dulu" |
| 5. Bukti | 35-46 | Saat diimpor, satu baris gagal berarti seluruh file ditolak. Data lama tetap utuh sampai filenya benar. | File ditolak, tabel produk tidak berubah. Teks: "Semua masuk, atau tidak sama sekali" |
| 6. Dampak | 46-53 | Admin cukup memperbaiki baris yang ditunjuk, lalu mengunggah ulang file yang sama dengan tenang. | Admin membetulkan satu sel, unggah ulang, centang hijau. Teks: "Perbaiki, unggah ulang" |
| 7. CTA | 53-60 | Data usahamu masih dipindahkan manual dari Excel? Ceritakan alurnya ke One Station. | Meja admin rapi, logo One Station kecil. Teks: "Ceritakan alurmu" |

Total suara 110 kata, sekitar 2 kata per detik.

## Suara dan musik
Musik: piano dan pad hangat, tempo pelan, menegang tipis di scene 3, melega di scene 5. Volume sekitar 20% di bawah suara.

| Scene | Efek suara |
|---|---|
| 1 | Berkas diletakkan |
| 2 | Ketikan keyboard |
| 3 | Nada bingung |
| 4 | Klik periksa |
| 5 | Nada tolak pendek |
| 6 | Nada centang |
| 7 | Satu nada lembut |

## Caption Threads
Impor ratusan produk, satu baris salah. Sisanya masuk? Jadi di sistem yang saya bangun, file bisa diperiksa dulu tanpa menyimpan apa pun. Baris yang bermasalah ditunjukkan sebelum diimpor. Data usahamu masih dipindahkan manual dari Excel? Ceritakan alurnya ke One Station.

## Catatan ketepatan
- Terverifikasi dari CLAUDE.md asa-be: satu baris gagal membuat seluruh file ditolak, dry_run memeriksa tanpa menulis, kategori harus sudah ada.
- Perlu dicek: tombol periksa sudah tersedia di layar web, bukan hanya di API.
- Tokoh dan angka di layar adalah ilustrasi kasus; beri label "ilustrasi kasus".
- Nama klien tidak ditampilkan. Perlu izin klien sebelum cerita diunggah.
- Tampilan layar memakai data contoh. Bila fitur belum dipakai di produksi, beri label "tampilan demo".
