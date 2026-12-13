# Script video 60 detik: "Stok tinggal satu, dua staf mengambilnya"

Format 9:16. Narator: Pieter, orang pertama, sebagai pembangun sistem. Nada: tenang, bercerita.
Tokoh rekaan (ilustrasi kasus): Dua staf gudang (ilustrasi).
Sumber kasus: repo asa-be.
Struktur: Hook, Masalah, Solusi, CTA.
Pesan: Semua perubahan stok lewat satu pintu yang mengunci baris stok, sehingga stok tidak pernah minus.

| Scene | Detik | Suara | Visual dan teks layar |
|---|---|---|---|
| 1. Hook | 0-4 | Stok tinggal satu, tapi dua staf mengambilnya bersamaan. | Dua staf di dua layar menekan Keluarkan barang pada produk yang sama, angka stok tertulis 1. Teks besar: "Stok 1, dua pengambil" |
| 2. Masalah | 4-14 | Stok alat kesehatan berubah dari banyak dokumen: penerimaan, surat jalan, dan cek stok. Kalau tiap dokumen mengubah angka sendiri, stok bisa salah. | Tiga dokumen berbeda dengan panah ke satu kotak stok. Teks: "Banyak dokumen, satu angka" |
| 3. Masalah memuncak | 14-24 | Lebih buruk lagi, dua permintaan bersamaan bisa sama-sama membaca angka lama, lalu sama-sama mengurangi, dan stok jadi minus. | Dua panah membaca angka 1, keduanya mengurangi, angka berubah menjadi -1 berwarna merah. Teks: "Stok minus" |
| 4. Solusi | 24-35 | Jadi di sistem yang saya bangun, semua perubahan stok lewat satu pintu. Barisnya dikunci, dicatat, dan diperbarui dalam satu transaksi. | Semua panah masuk satu pintu bergembok bertuliskan applyMovement, lalu satu baris riwayat tercatat. Teks: "Satu pintu, satu transaksi" |
| 5. Bukti | 35-46 | Dua permintaan bersamaan dilayani bergantian. Yang kedua membaca stok terbaru, dan ditolak bila stok tidak cukup. | Permintaan pertama berhasil, angka menjadi 0. Permintaan kedua muncul pesan "Stok tidak cukup". Teks: "Bergantian, tidak minus" |
| 6. Dampak | 46-53 | Jumlah stok selalu sama dengan total riwayat pergerakannya, jadi selisih bisa dilacak ke dokumen asalnya. | Daftar riwayat bertanda dokumen asal menjumlah ke angka stok, tanda sama dengan hijau. Teks: "Stok = total riwayat" |
| 7. CTA | 53-60 | Punya gudang yang stoknya sering tidak cocok? Ceritakan alurnya ke One Station. | Rak gudang rapi, logo One Station kecil di pojok bawah. Teks: "Ceritakan alurmu" |

Total suara 111 kata, sekitar 2 kata per detik.

## Suara dan musik
Musik: piano dan pad hangat, tempo pelan, menegang tipis di scene 3, melega di scene 5. Volume sekitar 20% di bawah suara.

| Scene | Efek suara |
|---|---|
| 1 | Dua klik hampir bersamaan |
| 2 | Dokumen ditumpuk |
| 3 | Nada peringatan rendah |
| 4 | Gembok berklik |
| 5 | Nada sukses lalu nada tolak pendek |
| 6 | Nada centang |
| 7 | Satu nada lembut |

## Caption Threads
Stok tinggal satu, tapi dua staf mengambilnya bersamaan. Jadi di sistem yang saya bangun, semua perubahan stok lewat satu pintu. Barisnya dikunci, dicatat, dan diperbarui dalam satu transaksi. Punya gudang yang stoknya sering tidak cocok? Ceritakan alurnya ke One Station.

## Catatan ketepatan
- Terverifikasi dari CLAUDE.md asa-be: perubahan stok hanya lewat applyMovement/applyMovements, baris stok dikunci SELECT ... FOR UPDATE dalam satu transaksi, dan dua request bersamaan yang mengurangi stok sama tidak boleh membuat stok minus. Invarian stok.quantity sama dengan jumlah stock_movements diuji.
- Perlu dicek ulang: bentuk pesan penolakan yang tampil di layar. Pesan di visual adalah ilustrasi.
- Nama fungsi applyMovement ditampilkan sebagai label teknis kecil, boleh dihapus untuk penonton awam.
- Staf dan angka stok adalah ilustrasi kasus.
- Nama klien tidak ditampilkan di layar. Perlu izin klien sebelum cerita diunggah.
- CTA sengaja lembut (mengajak bercerita, tanpa harga atau ajakan beli).
- Tampilan layar memakai data contoh. Bila fitur belum dipakai di produksi, beri label "tampilan demo".
