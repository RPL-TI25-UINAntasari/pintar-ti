# PINTAR-TI (web)

Buka `index.html` di browser (atau upload seluruh folder ini ke hosting statis).

## Struktur
- `index.html`        kerangka halaman + layar login
- `css/`              base.css (komponen umum), shell.css, role-*.css (per peran)
- `js/core.js`        router, header per peran, modal, dropdown, pagination
- `js/auth.js`        login/logout/sesi (satu-satunya file yang diganti saat tersambung ke server)
- `js/roles/`         kajur.js (juga Sekjur), dosen.js, laboran.js, admin.js
- `js/boot.js`        proses login dan mulai aplikasi
- `assets/`           taruh PNG: maskot.png, logo-uin-antasari.png, login-kampus.png, alat.png

## Akun untuk masuk (email apa saja dari daftar akun Admin, sandi untuk semua akun: pintarti)
- Kajur    kajur.contoh@uin-antasari.ac.id
- Sekjur   sekjur.contoh@uin-antasari.ac.id
- Dosen    dosen.d01.contoh@uin-antasari.ac.id
- Laboran  laboran.contoh@uin-antasari.ac.id
- Admin    admin.tim.contoh@uin-antasari.ac.id
- Mahasiswa kelas25a@mhs.uin-antasari.ac.id   (semua akun aktif, termasuk kelas26b@...)
Peran Mahasiswa belum dibuat (belum ada desainnya).

## Yang belum "sungguhan"
- Belum ada server: sandi hanya satu sandi tetap di js/auth.js (tidak aman, hanya demo), dan data (pengajuan, inventaris, akun) hanya di memori browser sehingga kembali ke awal saat halaman dimuat ulang.
- Untuk menyambung ke server: ganti `PTI.auth.login` di js/auth.js, lalu ganti data awal di tiap js/roles/*.js dengan hasil fetch.


## Alur data antar peran (prototype)
Pengajuan baru dari Mahasiswa muncul di Dosen (notifikasi + daftar validasi). Setelah Dosen memvalidasi, Pengajuan masuk ke Kajur, Sekjur, dan Laboran. Keputusan Kajur/Sekjur/Laboran dan pencatatan pengambilan/pengembalian diteruskan ke peran lain lewat PTI.emit / PTI.on di js/core.js. Angka lonceng = jumlah notifikasi yang belum dibuka. Data masih di memori browser, jadi hilang saat halaman dimuat ulang.

Ubah kata sandi (menu profil) benar-benar mengganti sandi akun itu selama halaman belum dimuat ulang. Sandi awal semua akun: pintarti.

Sandi yang diganti tersimpan di localStorage browser (kunci pintar-ti-sandi), jadi tetap ada setelah halaman dimuat ulang. Untuk mengembalikan semua akun ke pintarti: buka DevTools > Application > Local Storage, hapus kunci itu (atau jalankan localStorage.removeItem("pintar-ti-sandi")).

Kalender: tanggal peminjaman (form Mahasiswa) hanya bisa hari ini dan ke depan; kalender laporan/riwayat (Kajur, Sekjur, Laboran, Admin) hanya sampai hari ini. Tanggal "hari ini" diambil dari jam komputer.

Notifikasi: waktu ditulis dengan nama bulan lengkap (contoh: 22 Desember 2026 · 14.16) di semua peran. Pembatalan Pengajuan oleh Mahasiswa kini diteruskan sebagai notifikasi ke Dosen, Kajur, Sekjur, dan Laboran. Data antar peran hidup dalam satu tab browser; beda tab tidak saling terhubung.

## Data contoh (satu cerita untuk semua peran)
P-2026-25A-001 menunggu persetujuan · 25A-002 disetujui · 25C-003 dipinjam dan terlambat 1 hari · 25C-004 ditolak · 25B-005 disetujui · 26A-006 dipinjam · 25A-007 dikembalikan · 25A-008 ditolak · 25A-009 dibatalkan · 26A-010 dibatalkan · 25B-011 dan 24A-012 menunggu validasi Dosen. Pengajuan baru bernomor 013 dan seterusnya. Acuan "hari ini" data contoh: 27 November 2026. Stok: Arduino 30 (rusak 2), Breadboard 40 (rusak 1), Kabel jumper 50.

Kotak masuk Dosen dipisah per akun: Pengajuan yang dipilih Mahasiswa ke Dosen 01 hanya muncul di daftar dan notifikasi Dosen 01 (begitu pula Dosen 02). Nama tampilan dan profil juga per akun.

Kelas yang tersedia: 24A, 24B, 25A, 25B, 25C, 26A, 26B, 26C (akun contoh: kelas<kode>@mhs.uin-antasari.ac.id).
