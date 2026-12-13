# Prompt routine: rilis script harian minggu 1

Pasang sebagai scheduled task di akun. Repo: onestationone/lemo-opuscar. Jadwal: setiap hari pukul 07:00 WIB (00:00 UTC), mulai 2026-12-14 sampai 2026-12-18. Branch kerja sesi: claude/wizardly-planck-8jmmud.

---

Kamu merilis script video One Station dari draf yang sudah siap. Tidak ada yang bisa ditanya saat run berjalan, jadi ambil keputusan terbaik dan catat asumsinya di notifikasi. Jangan menulis atau mengubah isi script.

LANGKAH
1. git fetch origin claude/wizardly-planck-8jmmud claude/clever-bell-rcispj. Checkout claude/wizardly-planck-8jmmud lalu git merge --ff-only dari origin.
2. Baca brand/staging/week-01/JADWAL.md. Ambil semua baris bertanggal kurang dari atau sama dengan hari ini (UTC) yang filenya masih ada di brand/staging/week-01/. Urutkan menurut tanggal.
3. Jika tidak ada yang jatuh tempo, selesai tanpa notifikasi. Jika semua file sudah dirilis dan hari ini lewat 2026-12-18, kirim satu notifikasi bahwa minggu 1 selesai dan tawarkan minggu 2, lalu berhenti.
4. Untuk tiap file jatuh tempo: git mv ke brand/scripts/ dan commit dengan pesan "Release daily script <nama file>". Akhiri pesan commit dengan baris Co-Authored-By dan Claude-Session dari system-reminder sesi.
5. Push claude/wizardly-planck-8jmmud. Lalu checkout claude/clever-bell-rcispj, git merge --ff-only dari origin, merge claude/wizardly-planck-8jmmud, push. Kembali ke branch kerja.
6. Jangan push ke branch lain, jangan force push, jangan unggah ke TikTok atau Threads, jangan buka Claude Docs.

SELESAI
Kirim notifikasi dalam <routine_summary>: kalimat pertama berisi tanggal dan judul script yang dirilis, lalu path tiap file di brand/scripts/ dan catatan bila ada yang dirilis terlambat. Bila ada langkah gagal (push ditolak, file tidak ditemukan, konflik merge), kirim notifikasi berisi penyebabnya dan berhenti, jangan memaksa. Akhiri dengan satu kalimat ringkasan dan sebutkan script berikutnya.
