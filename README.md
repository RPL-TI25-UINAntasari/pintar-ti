# pintar-ti
APLIKASI PINTAR TI KELOMPOK 4 TI 25 A

# PINTAR-TI

**Peminjaman dan Inventaris Terpadu Alat Praktikum Teknologi Informasi**
Jurusan Teknologi Informasi, UIN Antasari Banjarmasin · Kelompok 4 TI25A

PINTAR-TI adalah prototype website untuk mengajukan, memvalidasi, menyetujui, dan memantau peminjaman alat praktikum. Tampilan dan alurnya dibuat mengikuti desain dan prototype Figma kelompok.

> Proyek ini adalah **prototype front-end** (HTML, CSS, JavaScript). Belum ada server maupun basis data. Semua data adalah data contoh dan kembali ke awal saat halaman dimuat ulang.

---

## Status pengerjaan

| Peran | Status |
|---|---|
| Login | Selesai |
| Mahasiswa | Selesai |
| Dosen | Belum dikerjakan |
| Laboran | Belum dikerjakan |
| Sekjur | Belum dikerjakan |
| Kajur | Belum dikerjakan |
| Admin | Belum dikerjakan |

### Fitur yang sudah ada

**Login**
- Form masuk dengan pesan error, tampil/sembunyikan sandi, dan info untuk "Lupa sandi?"
- Panel **Akun contoh untuk uji prototype** (Mahasiswa, Dosen, Kajur, Sekjur, Laboran, Admin). Saat ini hanya Mahasiswa yang dapat masuk.

**Mahasiswa**
- Beranda ringkasan status pengajuan
- Katalog alat dengan pencarian dan pilihan tanggal, serta halaman detail alat
- Form pengajuan dengan validasi (dosen, mata kuliah, alat dan jumlah, tanggal Senin–Jumat, keperluan) dan konfirmasi sebelum kirim
- Pengajuan saya, detail pengajuan dengan linimasa status, dan pembatalan pengajuan
- Notifikasi, riwayat dengan filter, profil, dan logout

---

## Cara menjalankan

Tidak perlu instalasi apa pun.

1. Unduh atau *clone* repositori ini.
2. Buka `index.html` di browser (Chrome, Edge, atau Firefox).
   Alternatif: di VS Code, pasang ekstensi **Live Server** lalu klik **Go Live**.
3. Setelah mengubah file, muat ulang dengan **Ctrl+F5**.

### Akun contoh

Di halaman login, tekan tombol **Mahasiswa** pada panel *Akun contoh untuk uji prototype*. Email dan sandi akan terisi otomatis, lalu tekan **Masuk**.

| Peran | Email contoh | Sandi contoh |
|---|---|---|
| Mahasiswa | `kelas25a.contoh@mhs.uin-antasari.ac.id` | `contoh123` |

Akun peran lain tersedia di daftar `ROLES` pada `js/app.js`, tetapi halamannya belum dibuat.

---

## Struktur proyek

```
.
├── index.html        Kerangka halaman
├── css/
│   └── style.css     Gaya dan variabel warna
├── js/
│   └── app.js        Data, halaman, aksi, dan state
├── assets/           Gambar (logo, maskot, foto alat, latar login)
└── README.md
```

### Aset gambar

Aset tidak disertakan di kode dan perlu dimasukkan sendiri ke folder `assets/`:

| File | Dipakai untuk |
|---|---|
| `login-kampus.png` | latar halaman login |
| `maskot.png` | maskot (login dan header) |
| `logo-uin-antasari.png` | logo UIN Antasari |
| `arduino-uno-r3.png` | foto Arduino Uno R3 |
| `breadboard-830.png` | foto Breadboard 830 titik |
| `kabel-jumper.png` | foto Kabel jumper |

Tanpa file-file ini aplikasi tetap berjalan; bagian gambar hanya tampil sebagai kotak kosong.

---

## Teknologi

- HTML, CSS, dan JavaScript biasa (tanpa framework dan tanpa proses build)
- Font **Poppins** dan **Inter** dari Google Fonts (perlu koneksi internet; jika offline, font bawaan sistem dipakai)
- Desain: Figma `KELOMPOK 4 PINTAR TI`

---

© 2026 PINTAR-TI. Proyek tugas kuliah.
