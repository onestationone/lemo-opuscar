# Script video 60 detik: "Sudah diretur, kenapa masih ditagih?"

Format 9:16. Narator: Pieter, orang pertama, sebagai pembangun sistem. Nada: tenang, bercerita.
Tokoh rekaan (ilustrasi kasus): Dimas, staf gudang yang mengecek stok di rumah sakit.
Sumber kasus: sistem distribusi dan konsinyasi alat kesehatan (repo asa-be), aturan retur di CLAUDE.md dan bagian 7 spesifikasi.
Struktur: Hook, Masalah, Solusi, CTA.
Pesan: stok titipan harus berkurang saat retur dikirim, supaya rumah sakit tidak ditagih untuk barang yang sudah kembali.

| Scene | Detik | Suara | Visual dan teks layar |
|---|---|---|---|
| 1. Hook | 0-4 | Barangnya sudah dikembalikan, kenapa rumah sakit masih ditagih? | Dua gambar berdampingan: rak titipan di rumah sakit yang kosong, dan lembar invoice dengan satu baris barang masih tertagih. Teks besar: "Sudah diretur, masih ditagih?" |
| 2. Masalah | 4-14 | Distributor alat kesehatan menitipkan barang di rumah sakit. Staf datang mengecek stok fisik, dan selisihnya dianggap pemakaian yang ditagihkan. | Dimas membawa tablet ke rak titipan, menghitung barang satu per satu. Layar cek stok menampilkan tiga kolom: Sistem, Fisik, Selisih. Teks: "Selisih = pemakaian = tagihan" |
| 3. Masalah memuncak | 14-24 | Kalau retur baru tercatat setelah barang sampai gudang pusat, cek stok hari itu membaca rak kosong sebagai pemakaian. | Kotak retur berada di truk di perjalanan. Layar cek stok: Sistem 10, Fisik 0, Selisih 10 menyala merah. Teks: "Barang di truk, tercatat terpakai" |
| 4. Solusi | 24-35 | Jadi di sistem yang saya bangun, stok titipan di rumah sakit berkurang begitu retur dikirim, tanpa menunggu barang tiba. | Surat Jalan retur berubah status ke "Dikirim", angka stok gudang konsinyasi turun seketika, bersamaan dengan barang naik ke truk. Teks: "Dikirim = stok titipan berkurang" |
| 5. Bukti | 35-46 | Saat staf mengecek stok, angka sistem sudah sama dengan rak. Selisih pemakaian hanya dari barang yang benar-benar terpakai. | Dimas mengecek lagi di hari yang sama. Layar cek stok: Sistem 0, Fisik 0, Selisih 0 berwarna hijau, baris barang lain menunjukkan selisih nyata. Teks: "Sistem = rak" |
| 6. Dampak | 46-53 | Invoice yang keluar akurat, dan rumah sakit tidak ditagih untuk barang yang sudah mereka kembalikan. | Draf invoice hanya memuat barang yang terpakai. Staf rumah sakit mengangguk, centang hijau muncul. Teks: "Tagihan sesuai pemakaian" |
| 7. CTA | 53-60 | Punya usaha dengan stok titipan atau banyak gudang? Ceritakan alurnya ke One Station. | Gudang pusat dan beberapa gudang rumah sakit terhubung garis tipis, logo One Station kecil di pojok bawah, teks kontak. Teks: "Ceritakan alur stokmu" |

Total suara 111 kata, sekitar 2 kata per detik.

## Suara dan musik
Musik: piano dan pad hangat, tempo pelan, tegang tipis di scene 3, melega di scene 5. Volume sekitar 20% di bawah suara.

| Scene | Efek suara |
|---|---|
| 1 | Satu denting hampa, kertas diletakkan |
| 2 | Langkah di lorong rumah sakit, ketukan layar tablet |
| 3 | Mesin truk menjauh, nada peringatan rendah |
| 4 | Klik status berubah, angka berhitung turun |
| 5 | Nada centang lembut |
| 6 | Cetak invoice, nada sukses |
| 7 | Satu nada lembut |

## Bahan visual
Tampilan layar dibuat dengan data contoh (nama produk generik, angka ilustrasi). Layar yang perlu direkam atau dibuat ulang: cek stok konsinyasi (Sistem, Fisik, Selisih), Surat Jalan retur dengan status Dikirim, dan draf invoice dari pemakaian. Nama klien tidak ditampilkan.

## Catatan ketepatan

Terverifikasi dari repo asa-be
- Model konsinyasi: barang dititipkan di rumah sakit, staf mengecek stok fisik, selisih stok sistem dan fisik dianggap pemakaian dan ditagihkan lewat invoice (spesifikasi bagian 1 dan 7.3).
- Retur menurunkan stok konsinyasi saat Surat Jalan berstatus dikirim, bukan saat sampai. Alasan di CLAUDE.md: kalau menunggu sampai diterima, cek stok di hari yang sama membaca rak yang sudah kosong sebagai pemakaian dan rumah sakit ditagih untuk barang yang baru dikembalikan.
- Pemakaian dihitung dari stok sistem dikurangi stok fisik dan menjadi dasar item invoice (bagian 6, kolom qty_used).

Disederhanakan
- Scene 3 ditulis sebagai kondisi ("kalau retur baru tercatat setelah ...") karena itu perilaku yang dihindari oleh rancangan sistem, bukan kejadian yang tercatat di klien. Jangan disajikan sebagai kejadian nyata di klien.
- Alur stok dua langkah Surat Jalan (dikirim, lalu diterima) tidak dijelaskan.

Ilustrasi kasus
- Dimas, angka 10 dan 0 di layar, dan baris barang contoh adalah rekaan.

Perlu dicek ulang
- Izin klien untuk menceritakan kasus ini, walau nama klien tidak ditampilkan.
- Status sistem: kode fase 1 sampai 5 sudah ada di repo, tetapi belum dicek apakah sudah dipakai di produksi. Bila belum, tandai layar sebagai "tampilan demo".
- Pelafalan "konsinyasi" dan "retur" saat rekaman.

Tentang CTA
- Panduan story script One Station biasanya melarang ajakan beli. CTA di sini sengaja lembut (mengajak bercerita, tanpa harga atau ajakan beli) sesuai permintaan struktur. Bila mau lebih aman, scene 7 bisa diganti gambar hasil saja.

Tawaran lanjutan: versi 30 detik atau versi bahasa Inggris.
