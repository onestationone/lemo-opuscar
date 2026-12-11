# Script video 60 detik: "Satu pemakaian, tertagih dua kali?"

Format 9:16. Narator: Pieter, orang pertama, sebagai pembangun sistem. Nada: tenang, bercerita.
Tokoh rekaan (ilustrasi kasus): Dua staf penagihan (ilustrasi).
Sumber kasus: repo asa-be.
Struktur: Hook, Masalah, Solusi, CTA.
Pesan: Baris pemakaian dikunci saat invoice dibuat, sehingga satu pemakaian tidak bisa ditagih dua kali.

| Scene | Detik | Suara | Visual dan teks layar |
|---|---|---|---|
| 1. Hook | 0-4 | Satu pemakaian barang, tapi tertagih dua kali? | Dua invoice berdampingan memuat baris barang yang sama, tanda tanya di atasnya. Teks besar: "Tertagih dua kali?" |
| 2. Masalah | 4-14 | Barang titipan di rumah sakit yang terpakai ditagih lewat invoice. Setiap pemakaian hanya boleh masuk satu invoice. | Daftar pemakaian dari cek stok, tiap baris berstatus Belum ditagih. Teks: "Satu pemakaian, satu invoice" |
| 3. Masalah memuncak | 14-24 | Masalahnya muncul saat dua staf membuat invoice dari pemakaian yang sama pada waktu yang sama. Dua-duanya bisa lolos. | Dua staf menekan Buat invoice bersamaan, kedua invoice terbit. Teks: "Dua staf, satu waktu" |
| 4. Solusi | 24-35 | Jadi di sistem yang saya bangun, baris pemakaian dikunci saat invoice dibuat, dan hanya pemakaian yang belum tertagih yang bisa dipilih. | Baris pemakaian bergembok saat staf pertama membuat invoice, daftar hanya menampilkan yang belum tertagih. Teks: "Dikunci saat ditagih" |
| 5. Bukti | 35-46 | Yang datang kedua menunggu, lalu melihat pemakaian itu sudah tertagih. Jadi tidak ada tagihan ganda. | Staf kedua melihat baris yang sama sudah berstatus Tertagih, tombol tidak aktif. Teks: "Tidak ada tagihan ganda" |
| 6. Dampak | 46-53 | Bila invoice dibatalkan sebelum ada pembayaran, pemakaiannya dibuka kembali supaya bisa ditagih ulang. | Invoice berstatus Batal, baris pemakaian kembali ke Belum ditagih. Teks: "Batal, dibuka lagi" |
| 7. CTA | 53-60 | Punya proses penagihan yang rawan ganda atau terlewat? Ceritakan alurnya ke One Station. | Berkas invoice rapi, logo One Station kecil di pojok bawah. Teks: "Ceritakan alurmu" |

Total suara 104 kata, sekitar 2 kata per detik.

## Suara dan musik
Musik: piano dan pad hangat, tempo pelan, menegang tipis di scene 3, melega di scene 5. Volume sekitar 20% di bawah suara.

| Scene | Efek suara |
|---|---|
| 1 | Kertas diletakkan |
| 2 | Ketukan jari di meja |
| 3 | Dua klik bersamaan |
| 4 | Gembok berklik |
| 5 | Nada tolak pendek |
| 6 | Nada centang |
| 7 | Satu nada lembut |

## Caption Threads
Satu pemakaian barang, tapi tertagih dua kali? Jadi di sistem yang saya bangun, baris pemakaian dikunci saat invoice dibuat, dan hanya pemakaian yang belum tertagih yang bisa dipilih. Punya proses penagihan yang rawan ganda atau terlewat? Ceritakan alurnya ke One Station.

## Catatan ketepatan
- Terverifikasi dari CLAUDE.md asa-be: consignment_usages dikunci FOR UPDATE berurutan id di createInvoiceFromUsages agar satu pemakaian tidak ditagih dua kali oleh dua request bersamaan; void hanya jika belum ada pembayaran, jurnal dibalik, dan invoice_id pada pemakaian dikosongkan supaya bisa ditagih ulang.
- Perlu dicek ulang: apa yang persis dilihat request kedua (pesan penolakan atau daftar yang sudah kosong). Visual scene 5 adalah ilustrasi.
- Staf dan tampilan layar adalah ilustrasi kasus.
- Nama klien tidak ditampilkan di layar. Perlu izin klien sebelum cerita diunggah.
- CTA sengaja lembut (mengajak bercerita, tanpa harga atau ajakan beli).
- Tampilan layar memakai data contoh. Bila fitur belum dipakai di produksi, beri label "tampilan demo".
