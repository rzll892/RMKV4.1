# Lyric Studio V4.1

Buka `index.html` di browser (disarankan Chrome atau Edge), atau jalankan `npx serve` di folder ini.

- `index.html`: kerangka halaman
- `style.css`: tampilan, mobile-first dengan navigasi tab
- `core.js`: state, tema, audio, waktu, parsing lirik, ukuran kanvas
- `engine.js`: latar, 10 template, widget pemutar, loop render
- `features.js`: ekspor video, UI, sinkron ketuk, cover, editor baris, latar kustom, watermark, preset dan proyek, bantuan AI, serta Auto lirik dan Auto sinkron (Whisper di Web Worker + penyelarasan teks ke waktu)
- `wave.js`: editor gelombang suara (penanda baris yang bisa ditarik, waktu kata, dengar sekitar penanda)
- `source.js`: pencarian lirik berwaktu (LRCLIB), impor file lirik, dan koreksi waktu terhadap musik
- `app.js`: navigasi tab dan inisialisasi

Skrip dimuat sebagai script biasa dan berbagi satu scope, jadi urutan di `index.html` harus dipertahankan. Bantuan AI hanya aktif di dalam Claude.

Auto lirik dan Auto sinkron memakai Whisper (transformers.js) dari CDN dan model dari Hugging Face, jadi perlu internet saat pertama kali. Disarankan membuka lewat server lokal (`npx serve`) di Chrome atau Edge.

V3.2: waktu per kata dan waktu vokal selesai disimpan per baris (Auto lirik dan Auto sinkron), dipakai oleh Karaoke dan Word-track serta untuk menghilangkan baris saat vokal berhenti. Editor baris menandai baris yang kurang cocok dengan suara, ada tombol geser semua waktu, dan opsi saring vokal sebelum didengarkan.

V3.3: editor gelombang di tab Lirik. Urutan skrip: core, engine, features, wave, app.

V3.4: Typewriter dan Handwriting juga mengikuti waktu kata (selain Karaoke dan Word-track).

V3.5: Auto lirik lebih aman di HP (model tiny dan waktu per kalimat bawaan, batas waktu, tombol Batalkan, model dilepas dari memori setelah selesai, dan tidak lagi berpindah ke thread utama bila worker mati di tengah jalan).

V3.6: model small diblokir di HP berRAM kecil (penyebab crash), batas waktu HP maksimal 4 menit. Alur disarankan untuk lirik lengkap: buat dengan model small di komputer, simpan proyek, lalu buka di HP.

V3.7: Cocokkan musik dan lirik. Urutan skrip: core, engine, features, wave, source, app.

V3.8: gaya pemutar (kartu, kaset, piringan hitam, CD, minimal, lower-third), letak atas, tengah, atau bawah, ukuran dan huruf judul, teks panjang berjalan (marquee), dan huruf pertama judul menggantikan tulisan V3 saat tanpa cover.

V3.9: watermark teks dan logo (bentuk, transparansi, mode tampil) dan zona aman yang bisa diaktifkan atau dimatikan (TikTok, Reels, Shorts, gabungan).

V4.0: visualizer audio (batang spektrum, radial, gelombang, debu bass) dengan pengaturan kekuatan.

V4.1: reaksi pada bagian lagu (reff dikenali dari energi audio dan baris lirik berulang): zoom dan getar beat, visualizer, dan cahaya latar lebih kuat di reff, kilatan halus pada ketukan kuat, dan pita reff di editor gelombang.
