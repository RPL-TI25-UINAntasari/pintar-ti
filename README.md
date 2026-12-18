# pintar-ti
APLIKASI PINTAR TI KELOMPOK 4 TI 25 A

# Panduan Tim — PINTAR-TI (HTML Prototype)

Dokumen ini adalah acuan bersama agar semua anggota kelompok yang mengerjakan peran **Dosen, Laboran, Sekjur, Kajur, dan Admin** menghasilkan kode yang seragam dan tidak saling bertabrakan.

Halaman yang sudah jadi: **Login** dan seluruh alur **Mahasiswa**. Peran lain belum dibuat.

---

## 1. Struktur proyek

```
HTML FIGMA/
├── index.html        → kerangka saja (jangan diisi konten)
├── css/
│   └── style.css     → semua gaya + variabel warna
├── js/
│   └── app.js        → data, halaman (V), aksi (A), state (S)
├── assets/           → gambar (logo, maskot, foto alat, dll.)
└── PANDUAN-TIM.md    → dokumen ini
```

Cara menjalankan: buka `index.html` di browser (atau pakai ekstensi **Live Server** di VS Code). Tidak perlu install apa pun. Setelah mengubah file, tekan **Ctrl+F5**.

Jalur gambar:
- Di `css/style.css` tulis `url(../assets/nama.png)` (karena CSS ada di folder `css/`).
- Di `js/app.js` atau `index.html` tulis `assets/nama.png`.

---

## 2. Aturan wajib (supaya tampilan sama)

1. **Ikuti Figma.** Sumber kebenaran adalah file Figma `KELOMPOK-4-PINTAR-TI` (file key `mP7wl0laRaQ6JuLcLEaouE`). Jika kode dan Figma berbeda, ikuti Figma.
2. **Jangan ubah** bagian Login dan Mahasiswa tanpa persetujuan koordinator. Jika ada bug, laporkan dulu.
3. **Jangan buat warna, font, atau ukuran baru.** Pakai variabel dan class yang sudah ada (bagian 3 dan 4).
4. **Satu peran = satu orang** dalam satu waktu, supaya tidak terjadi bentrok file.
5. **Bahasa antarmuka: Bahasa Indonesia**, nada singkat dan jelas, sama seperti halaman Mahasiswa.
6. **Aset** (gambar) dimasukkan ke `assets/` dengan nama huruf kecil dan tanda hubung, contoh: `arduino-uno-r3.png`.

---

## 3. Desain dasar (token)

Semua ada di bagian `:root` pada `css/style.css`. Gunakan lewat `var(--nama)`.

| Variabel | Nilai | Dipakai untuk |
|---|---|---|
| `--page` | `#fff6ec` | latar halaman |
| `--card` | `#fff` | kartu, header, footer |
| `--bd` | `#e5cdb5` | garis pembatas |
| `--in` | `#8a7563` | border input dan tombol outline |
| `--pri` | `#f3880e` | tombol utama |
| `--strong` | `#b45309` | menu aktif, teks aksen |
| `--tint` | `#ffe8d1` | latar lembut, tag, alert info |
| `--tx` | `#2b2118` | teks utama |
| `--tx2` | `#6b5b4b` | teks sekunder |
| `--err` / `--errbg` | `#b91c1c` / `#fde8e8` | error |
| `--ok` | `#15803d` | sukses |

Font: **Poppins** untuk judul (`h1` 32px, `h3` 20px) dan **Inter** untuk isi (14px). Radius: 12px untuk input/tombol, 16px untuk kartu. Jarak antar bagian: kelipatan 8px (8, 16, 24, 32).

---

## 4. Komponen yang boleh dipakai ulang

### Class CSS

| Class | Fungsi |
|---|---|
| `.card` / `.card.s` | kartu besar / kartu kecil (padding 16) |
| `.btn`, `.btn.p`, `.btn.g`, `.btn.w` | tombol outline / utama / tanpa border / lebar penuh |
| `.ctl` | pembungkus input, select, atau textarea (`.ctl.e` = error, `.ctl.ta` = textarea) |
| `.fl` | label + kolom (lewat fungsi `fld`) |
| `.row`, `.row.a` | baris responsif / baris tanpa bungkus |
| `.g3` | grid 3 kolom |
| `.badge` + `.b-w/.b-g/.b-b/.b-r/.b-x` | status (kuning, hijau, biru, merah, abu) |
| `.tb` + `.tr` + `.tr.h` | tabel (`.tr.h` = baris judul, 5 kolom) |
| `.al`, `.al.ok`, `.al.in` | alert |
| `.md` + `.ov` | modal (lewat fungsi `modal()`) |
| `ol.tl` | linimasa status |
| `.em`, `.cap`, `.sub` | pesan error, teks kecil, teks sekunder |

### Fungsi bantu di `app.js`

| Fungsi | Kegunaan |
|---|---|
| `page(aktif, isi)` | membungkus halaman: header + isi + footer |
| `hdr(aktif)` | header (saat ini khusus Mahasiswa) |
| `fld(label, isi, hint, error)` | satu kolom form lengkap dengan hint/error |
| `bd(kodeStatus)` | badge status |
| `fd(tgl)` / `fp(dari, sampai)` | format tanggal / periode ("30 November–2 Desember 2026") |
| `go(rute, id?)` | pindah halaman |
| `info(pesan)` | notifikasi singkat yang hilang sendiri |
| `R()` | render ulang layar |
| `by(id)`, `itx(pengajuan)` | cari pengajuan, ringkas daftar alat |
| `I.chev`, `I.cal`, `I.eye`, `I.bell`, `I.out` | ikon SVG |

### Kode status pengajuan

`wait` Menunggu Validasi Dosen · `ok` Disetujui · `out` Dipinjam · `ret` Dikembalikan · `rej` Ditolak · `can` Dibatalkan.
Jika peran Anda butuh status baru, **jangan menambah sendiri**; diskusikan dulu di grup lalu tambahkan ke objek `ST` satu kali oleh koordinator.

---

## 5. Cara kerja `app.js` (ringkas)

Aplikasi ini satu halaman (SPA) tanpa framework.

- **`S`** = state (halaman aktif `S.r`, data form, modal, dll.).
- **`V`** = kumpulan halaman. Setiap halaman adalah fungsi yang mengembalikan teks HTML. Contoh: `V.beranda()`.
- **`A`** = kumpulan aksi (klik tombol). Contoh: `A.login()`.
- **`SUB`** = daftar pengajuan. **`N`** = notifikasi. **`TOOLS`** = daftar alat. Data ini dipakai bersama semua peran.

Menghubungkan tombol ke aksi memakai atribut:

```html
<button class="btn p" data-a="namaAksi" data-v="nilai" data-x="id">Teks</button>
```

Saat diklik, fungsi `A.namaAksi(v, dataset, event)` dijalankan (`v` = isi `data-v`, `dataset.x` = isi `data-x`).

Pengikatan input: `data-m` (login/pencarian), `data-f` (form pengajuan), `data-p` (profil), `data-h` (filter riwayat).

---

## 6. Rencana pembagian peran

Setiap peran punya **file JS sendiri** supaya tidak bentrok saat digabung.

| Peran | File yang dikerjakan | Awalan rute | Penanggung jawab |
|---|---|---|---|
| Dosen | `js/dosen.js` | `dosen_` | ……… |
| Laboran | `js/laboran.js` | `laboran_` | ……… |
| Sekjur | `js/sekjur.js` | `sekjur_` | ……… |
| Kajur | `js/kajur.js` | `kajur_` | ……… |
| Admin | `js/admin.js` | `admin_` | ……… |
| Koordinator (inti & gabung) | `js/app.js`, `css/style.css`, `index.html` | – | ……… |

CSS tambahan khusus peran: tulis di bagian paling bawah `css/style.css` di bawah komentar `/* === DOSEN === */` dst. (satu blok per peran, jangan menyentuh blok orang lain).

---

## 7. Langkah 0 — disiapkan koordinator SEKALI sebelum anggota mulai

Saat ini beberapa bagian `app.js` masih terkunci untuk Mahasiswa. Koordinator perlu menyiapkan ini lebih dulu, lalu membagikan hasilnya ke semua anggota.

1. **Muat file peran** di `index.html`, sebelum penutup `</body>` (setelah `app.js`):
   ```html
   <script src="js/app.js"></script>
   <script src="js/dosen.js"></script>
   <script src="js/laboran.js"></script>
   <script src="js/sekjur.js"></script>
   <script src="js/kajur.js"></script>
   <script src="js/admin.js"></script>
   ```
   Buat kelima file itu dalam keadaan kosong terlebih dulu. Jika `app.js` memanggil `R()` di baris terakhir, pindahkan pemanggilan itu ke skrip terakhir atau gunakan `window.addEventListener('load', R)` agar semua halaman peran sudah terdaftar.
2. **Izinkan rute baru.** Di `app.js`, aksi `A.go` sekarang hanya menerima daftar rute Mahasiswa. Ubah menjadi umum:
   ```js
   go:(v,d)=>{ if(V[v]) go(v, d.x) }
   ```
3. **Header per peran.** Fungsi `hdr()` sekarang memuat menu Mahasiswa. Ubah agar menerima daftar menu dan nama pengguna dari peran yang aktif (simpan peran login di `S.role`, misalnya `'mahasiswa'`).
4. **Login per peran.** Di `A.login`, setelah akun cocok, arahkan ke beranda sesuai peran:
   ```js
   const HOME={mahasiswa:'beranda',dosen:'dosen_beranda' /* dst */};
   ```
   Hapus pesan "belum tersedia" untuk peran yang sudah selesai.
5. Lakukan commit dan beri tahu tim: **"Langkah 0 selesai, silakan tarik (pull)."**

---

## 8. Cara menambah halaman untuk sebuah peran

Contoh untuk Dosen, di `js/dosen.js`:

```js
/* Halaman */
Object.assign(V, {
  dosen_beranda(){
    return page('', `<h1>Beranda Dosen</h1>
      <div class="card"><h3>Menunggu validasi</h3>
        ${SUB.filter(s=>s.st==='wait').map(s=>`
          <div class="tr"><span>${s.id}</span><span>${itx(s)}</span>${bd(s.st)}
          <button class="btn p" data-a="go" data-v="dosen_detail" data-x="${s.id}">Lihat detail</button></div>`).join('')}
      </div>`);
  }
});

/* Aksi */
Object.assign(A, {
  dosen_validasi(v){ const s=by(v); s.st='ok'; info('Pengajuan divalidasi.'); R(); }
});
```

Aturan penamaan:
- Semua nama halaman dan aksi **berawalan nama peran** (`dosen_...`) agar tidak bentrok dengan peran lain.
- Jangan mengubah `V.beranda`, `V.katalog`, dst. milik Mahasiswa.
- Ikuti pola halaman Mahasiswa: judul `h1`, kartu `.card`, tombol aksi utama `.btn.p`, tombol kedua `.btn`.
- Untuk setiap layar di Figma, catat nomor *node*-nya di komentar atas fungsi supaya mudah dicek ulang.

Daftar periksa tiap halaman:
- [ ] Sesuai Figma (susunan, teks, warna).
- [ ] Hanya memakai variabel dan class yang ada.
- [ ] Tidak ada teks yang tertulis ganda atau nyasar.
- [ ] Alur klik sesuai prototype Figma.
- [ ] Tampil rapi di lebar layar kecil (±400px).
- [ ] Tidak ada error merah di Console browser (F12).

---

## 9. Cara kerja tim (Git)

Disarankan memakai **GitHub** satu repositori bersama.

**Pertama kali (koordinator):**
1. Buat repositori di GitHub, undang semua anggota.
2. Unggah folder proyek ini (termasuk `assets/`).

**Pertama kali (setiap anggota):**
```bash
git clone <alamat-repositori>
cd <nama-folder>
git checkout -b fitur/dosen      # ganti dosen dengan peran Anda
```

**Setiap hari:**
```bash
git pull origin main             # ambil perubahan terbaru
# ...kerjakan file peran Anda...
git add .
git commit -m "dosen: halaman beranda"
git push origin fitur/dosen
```
Lalu buat **Pull Request** ke `main` di GitHub. Koordinator memeriksa lalu menggabungkan.

Format pesan commit: `peran: isi singkat`, contoh `laboran: daftar peminjaman aktif`.

**Jika tidak memakai Git** (misalnya kirim lewat grup chat):
- Setiap anggota hanya mengirim **file miliknya** (`js/dosen.js`, dan blok CSS-nya).
- Koordinator yang menempelkan ke proyek utama dan menyebarkan hasil gabungan.
- Jangan pernah saling menimpa `app.js` dan `style.css` tanpa lewat koordinator.

---

## 10. Data bersama dan data contoh

- Semua peran memakai data contoh yang sama (`SUB`, `N`, `TOOLS`). Jika perubahan status dilakukan Dosen, tampilan Mahasiswa ikut berubah karena data-nya satu.
- Akun contoh ada di daftar `ROLES` di `app.js` (email, sandi contoh `contoh123`). Jangan mengubah email peran lain tanpa kabar ke tim.
- Data ini hanya ada di memori browser; saat halaman di-refresh, data kembali ke awal. Itu sengaja karena ini prototype.

---

## 11. Alur status pengajuan (acuan semua peran)

```
Mahasiswa kirim → wait (Menunggu Validasi Dosen)
  → Dosen validasi → (menunggu persetujuan Kajur/Sekjur)
  → Kajur/Sekjur setuju → ok (Disetujui)
  → Laboran serahkan alat → out (Dipinjam)
  → Laboran terima kembali → ret (Dikembalikan)

Cabang: ditolak → rej  ·  dibatalkan mahasiswa → can
```

Pastikan setiap peran hanya mengubah status yang menjadi tanggung jawabnya.

---

## 12. Jika menemui masalah

| Gejala | Kemungkinan penyebab |
|---|---|
| Halaman kosong | ada kesalahan sintaks di JS; buka F12 → Console |
| Gambar tidak tampil | nama file/ekstensi beda, atau jalur salah (lihat bagian 1) |
| Perubahan tidak muncul | belum Ctrl+F5 (cache browser) |
| Tombol tidak bereaksi | nama di `data-a` tidak sama dengan nama fungsi di `A` |
| Halaman tidak bisa dibuka lewat tombol | nama rute belum ada di `V` atau belum diizinkan di `A.go` |
| Tampilan peran lain berubah | ada yang mengedit kelas/komponen bersama; kembalikan lewat Git |

Pertanyaan atau usulan perubahan komponen bersama: sampaikan di grup, jangan langsung diubah sendiri.
