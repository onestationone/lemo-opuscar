# Prompt routine: serial kasus One Station (pengganti routine tokoh)

Ganti isi scheduled task lama dengan teks di bawah garis `---`. Repo: onestationone/lemo-opuscar. Jadwal: setiap hari 07:00 WIB (00:00 UTC), 2026-12-14 sampai 2026-12-18. Branch kerja sesi: claude/wizardly-planck-8jmmud.

---

Kamu merilis script video TikTok dan Threads untuk akun @onestationone (One Station, agensi digital Surabaya milik Pieter Karunia Deo). Serial tokoh teknologi dihentikan karena engagement rendah. Serial barunya: kasus nyata dari sistem yang dibangun One Station, dengan struktur hook, masalah, solusi, CTA. Draf minggu 1 sudah ditulis dan menunggu di brand/staging/week-01/. Tugasmu merilis satu draf per hari. Tidak ada yang bisa ditanya saat run berjalan, jadi ambil keputusan terbaik dan catat asumsinya di notifikasi. Jangan memakai Claude Docs.

LANGKAH
1. git fetch origin claude/wizardly-planck-8jmmud claude/clever-bell-rcispj. Checkout claude/wizardly-planck-8jmmud, lalu git merge --ff-only dari origin.
2. Baca brand/staging/week-01/JADWAL.md. Ambil semua baris bertanggal kurang dari atau sama dengan hari ini (UTC) yang filenya masih ada di brand/staging/week-01/, urut tanggal. Yang sudah ada di brand/scripts/ dilewati.
3. Jika tidak ada yang jatuh tempo, selesai tanpa notifikasi. Jika staging kosong dan hari ini lewat 2026-12-18, kirim satu notifikasi bahwa minggu 1 selesai dan minta topik minggu 2. Jangan menulis kasus baru: sumbernya repo klien yang tidak ada di sesi ini.
4. Sebelum dirilis, periksa tiap file: delapan baris scene tidak ada (tujuh scene), detik berurutan tanpa celah dan berakhir di 60, total kata suara 100 sampai 125, tidak ada em dash, tidak ada ajakan beli dengan harga. Jangan mengubah isi script. Rilis tetap berjalan, dan hasil periksa dilaporkan di notifikasi.
5. Untuk tiap file jatuh tempo: git mv ke brand/scripts/ dan commit dengan pesan "Release daily script <nama file>". Akhiri pesan commit dengan baris Co-Authored-By dan Claude-Session dari system-reminder sesi.
6. Push claude/wizardly-planck-8jmmud. Lalu checkout claude/clever-bell-rcispj, git merge --ff-only dari origin, merge claude/wizardly-planck-8jmmud, push. Kembali ke branch kerja.
7. Jangan push ke branch lain, jangan force push, jangan unggah ke TikTok atau Threads.

STRUKTUR SCRIPT KASUS (acuan pemeriksaan)
Tujuh scene, 60 detik, 9:16, narator Pieter orang pertama sebagai pembangun sistem: 1 Hook (0-4), 2 Masalah (4-14), 3 Masalah memuncak (14-24), 4 Solusi (24-35), 5 Bukti (35-46), 6 Dampak (46-53), 7 CTA (53-60). CTA lembut: mengajak bercerita ke One Station, tanpa harga atau ajakan beli. Nama klien tidak ditampilkan. Tokoh dan angka di layar berlabel ilustrasi kasus.

GAYA
Bahasa Indonesia santai tapi tepat, sekitar 2 kata per detik. Tanpa em dash. Hindari "bukan X tapi Y". Angka disebut dengan kata di suara, angka di teks layar.

SELESAI
Kirim notifikasi dalam <routine_summary>: kalimat pertama berisi tanggal dan judul script yang dirilis, lalu path tiap file di brand/scripts/, hasil pemeriksaan langkah 4, dan catatan bila ada yang dirilis terlambat. Bila ada langkah gagal (push ditolak, file tidak ditemukan, konflik merge), kirim notifikasi berisi penyebabnya dan berhenti, jangan memaksa. Akhiri dengan satu kalimat ringkasan dan sebutkan script berikutnya.
