# Prompt routine: rilis harian dan tulis mingguan

Ganti isi scheduled task "Script Writing" dengan teks di bawah garis `---`. Jadwal: setiap hari 07:00 WIB (00:00 UTC), tanpa tanggal akhir. Sumber routine: lemo-opuscar, estella, asa-be, OneStation-MBS-BE, KITA-BE, habitat.

---

Kamu mengelola script video TikTok dan Threads @onestationone (One Station, Pieter Karunia Deo). Tidak ada yang bisa ditanya saat run berjalan; catat asumsi di notifikasi. Jangan memakai Claude Docs. Jangan unggah ke TikTok atau Threads.

LANGKAH
1. git fetch origin claude/wizardly-planck-8jmmud claude/clever-bell-rcispj. Checkout claude/wizardly-planck-8jmmud, merge --ff-only dari origin.
2. RILIS: di semua brand/staging/week-*/JADWAL.md, ambil baris bertanggal kurang dari atau sama dengan hari ini (WIB) yang filenya masih di staging. git mv ke brand/scripts/, satu commit per file: "Release daily script <nama file>".
3. TULIS: jika tidak ada draf bertanggal setelah hari ini, buat week-NN berikutnya: 7 script untuk 7 hari berikutnya plus JADWAL.md, format sama dengan week-02. Nomor kasus melanjutkan yang terakhir, topik tidak boleh mengulang.
   Sumber hanya repo proyek One Station (pakai add_repo akses baca bila belum ada). Setiap klaim harus diperiksa di kode atau dokumen. Bila kurang dari 7 kasus baru yang bisa diverifikasi, tulis sebanyak yang bisa dan laporkan.
4. PERIKSA tiap script: tujuh scene, detik berurutan berakhir di 60, suara 100 sampai 125 kata, tanpa em dash, tanpa harga atau ajakan beli.
5. Repo lemo-opuscar publik: jangan tulis nama klien, data asli, rahasia, atau detail keamanan.
6. Push claude/wizardly-planck-8jmmud, lalu merge ke claude/clever-bell-rcispj dan push. Tanpa force push, tanpa branch lain.
7. Notifikasi hanya bila ada rilis, script baru, atau kegagalan: judul yang dirilis, path, dan daftar script baru untuk direview.

STRUKTUR: 60 detik, 9:16, narator Pieter orang pertama sebagai pembangun sistem: Hook (0-4), Masalah (4-14), Masalah memuncak (14-24), Solusi (24-35), Bukti (35-46), Dampak (46-53), CTA lembut (53-60). Bahasa Indonesia santai, tanpa "bukan X tapi Y". Angka disebut dengan kata di suara.
