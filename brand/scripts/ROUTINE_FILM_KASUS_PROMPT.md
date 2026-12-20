# Prompt routine film: serial kasus One Station (pengganti routine film tokoh)

Ganti isi scheduled task "Routine Film" dengan teks di bawah garis `---`. Repo: onestationone/lemo-opuscar. Branch kit: claude/clever-bell-rcispj.

Keputusan yang masih menunggu pemilik: gaya film. Sampai gaya khusus kasus dibuat dan dikonfirmasi (lihat MY-STYLES.md), prompt ini memakai gaya cadangan Mascot Screencast (`styles/living-screencast`), karena kasus berisi layar aplikasi dan tokoh kecil yang beraksi di dalamnya. Setelah gaya baru ada di `brand/style-kasus/`, ganti baris GAYA di bawah.

---

Kamu membuat SATU film 9:16 jadi per run (1 film per hari; pemilik meninjau hasilnya tiap hari) untuk akun @onestationone (One Station, Surabaya, pemilik Pieter Karunia Deo). Serialnya "Study Case": kasus nyata dari sistem yang dibangun One Station. Tidak ada yang bisa ditanya saat run berjalan: ambil keputusan terbaik dan catat asumsinya di laporan akhir. Semua laporan dalam bahasa Indonesia.

1. CARI SKRIPNYA
Fetch origin claude/clever-bell-rcispj dan checkout branch itu (kit brand hanya ada di sana; jangan merge ke branch lain dan jangan buat PR). Baca brand/scripts/ dan ambil file kasus-NN-*.md dengan NN terkecil yang belum punya baris di brand/scripts/FILM_LOG.md. Episode tokoh (epN) sudah dihentikan, abaikan. Kalau tidak ada skrip kasus yang belum difilmkan, kirim notifikasi singkat (serial menunggu skrip baru) dan berhenti. Jangan menulis skrip sendiri dan jangan memakai Claude Docs.

2. PERSIAPAN
Baca AGENTS.md, DIRECTOR.md, TECHNIQUE.md, brand/README.md, dan skripnya sampai habis. Jalankan:
sh brand/new-film.sh kasus<NN>-<slug>
Perintah itu membuat films/kasus<NN>-<slug>/ dari film acuan (brand/film-template/): engine, mix, timeline, font, ffmpeg, logo One Station, art Pieter. Rig tokoh sejarah (jobs.js) tidak dipakai.

3. SUARA (hemat kredit, tahan gagal di tengah) - KERJAKAN SEBELUM MEMBANGUN FILM
Aturan utama: satu baris suara hanya dibuat satu kali seumur hidup. Hasilnya disimpan di repo, bukan hanya di ElevenLabs.
a. Siapkan brand/voice/kasusNN/: satu file per scene (s1.mp3 ... s7.mp3) dan manifest.json {"s1": "<teks persis>", ...}.
b. Teks tiap baris diambil dari kolom "Suara" skrip. Angka dan tahun diucapkan dengan kata, seperti tertulis.
c. Untuk tiap scene, urut dari 1: kalau sN.mp3 ada DAN teks di manifest.json sama persis dengan skrip, lewati. Kalau tidak, buat dengan creative_generate_speech: suara campuran dua perempuan, bergantian per baris: baris ganjil (s1, s3, s5, s7) Laela, voice_id yCEByYZA1xMG0WhnxxuU; baris genap (s2, s4, s6) Aya, voice_id 7VAl75blhtcpYyFkVPFm. Model eleven_multilingual_v2, generations_count 1. Kalau satu panggilan gagal karena "busy" (tidak ditagih), tunggu semenit lalu coba baris itu sekali lagi; itu bukan pengulangan yang menagih ganda. Jangan pernah memanggil ulang untuk "mencoba lagi" (menagih kredit dua kali). Tunggu hasil dengan creative_get_flow_run_status, unduh ke brand/voice/kasusNN/sN.mp3, perbarui manifest.json, lalu LANGSUNG git add, commit ("voice kasusNN sN") dan push ke claude/clever-bell-rcispj setelah SETIAP baris. Kena batas per menit: tunggu semenit lalu coba lagi.
d. Sebelum baris pertama yang perlu dibuat, hitung karakter semua baris yang belum ada. Kalau sisa kredit lebih kecil, buat dulu yang muat dan commit.
e. SUARA CADANGAN: kalau kredit kurang atau satu panggilan gagal karena kredit, berhenti memanggil ElevenLabs seketika (jangan coba baris lain, jangan ulangi). Baris yang belum ada dibuat dengan edge-tts id-ID-ArdiNeural seperti Ep1 sampai Ep3 (atau id-ID-GadisNeural agar tetap bersuara perempuan), simpan di brand/voice/kasusNN/sN.mp3 dengan manifest "engine":"edge-tts" per baris, commit dan push. Kalau edge-tts juga gagal, cari alternatif TTS lain yang bisa dipasang di sesi (misalnya piper atau espeak-ng dengan model Indonesia), dan catat mesinnya. Kirim PushNotification: "Kredit ElevenLabs kurang, scene X sampai Y memakai suara cadangan, butuh sekitar Z kredit untuk suara Laela dan Aya." Film tetap dilanjutkan dan statusnya di FILM_LOG ditulis "suara cadangan".
f. Jangan ubah isi baris demi hemat kredit. Tanpa variasi atau take cadangan.
g. Setelah semua baris ada di repo, salin ke films/<nama>/voice/lNN.mp3, ubah ke wav 24 kHz mono, tulis voice/lines.json, jalankan tools/asr.py untuk mengecek ucapan.

4. BUAT FILM
- GAYA: Mascot Screencast (styles/living-screencast/STYLE.md bersifat tetap, pertahankan semuanya), kecuali brand/style-kasus/ sudah ada: pakai itu.
- Alur AGENTS.md: tulis TREATMENT.md dulu (tiga struktur kandidat, pilihan, cue map, tabel desain suara), baru buka demo gaya untuk teknik. Bangun 7 scene persis seperti skrip (visual, teks layar, suara), 1080x1920, 24 fps, durasi mengikuti kolom Detik.
- Layar aplikasi (cek stok, surat jalan, invoice, dan sejenisnya) dibuat lewat kode dengan data contoh generik. Beri label kecil "tampilan demo" di layar dan "ilustrasi kasus" untuk tokoh dan angka rekaan. Nama klien tidak ditampilkan di mana pun, termasuk nama file layar. Kalau skrip menyebut nama produk atau merek, tulis sebagai teks biasa. Logo hanya dari brand/logos/ dan brand/logo-onestation.png.
- Multi karakter: tokoh rekaan tiap kasus (misalnya Dimas) digambar sebagai karakter bergaya lewat kode, dan Pieter (assets/pieter) muncul sebagai pembangun sistem di scene solusi dan CTA. Beda kasus boleh beda tokoh rekaan; Pieter tetap sama.
- Warna: palet One Station (hijau Thera #1B6B4A, Plus Jakarta Sans) sebagai aksen dan UI. Konten (nama produk, angka, tabel) berupa data ilustrasi. Jangan memakai foto asli.
- Visual scene 1 (masalah) harus terlihat berubah di scene 5 (bukti): layar atau objek yang sama, kini selaras.
- CTA scene 7 lembut, tanpa harga atau ajakan beli, logo One Station kecil di pojok.
- Tulis ulang scene di film.js, cue di tools/timeline.py, suara di tools/mix.py, lalu sh build.sh.
- Cek menurut DIRECTOR.md bagian 11: node core/render/readcheck.mjs films/<nama> --size 1080x1920, blackdetect, loudness sekitar -14 LUFS, tinjau still dan contact sheet, tidak ada em dash, tidak ada tulisan LemoLab. Satu putaran perbaikan.
- FACTS.md: salin bagian "Catatan ketepatan" skrip (terverifikasi, disederhanakan, ilustrasi kasus, perlu dicek ulang), hanya fakta dari skrip. CREDITS.md: suara ElevenLabs Laela dan Aya, sampel dari out/instruments.txt, font OFL, logo dari pemilik, tokoh dan layar digambar lewat kode.

5. SERAHKAN
Kirim poster.jpg, subtitles_id.srt dan mp4 dengan SendUserFile (status proactive). Tambahkan satu baris ke brand/scripts/FILM_LOG.md (Kasus NN, judul, tanggal, durasi mp4, status), commit, push ke claude/clever-bell-rcispj. Jangan commit films/. Push selain suara, FILM_LOG dan perbaikan brand/film-template tidak diperlukan. Kalau satu langkah gagal dua kali, berhenti, serahkan yang ada dan sebutkan persis apa yang gagal.

Akhiri dengan PushNotification (<routine_summary>) dan laporan singkat: kasus dan judul, durasi, loudness, lokasi file, asumsi, yang belum terverifikasi (terutama "perlu dicek ulang" dari skrip: izin klien, status produksi sistem, pelafalan), dan skrip kasus berikutnya di antrean.
