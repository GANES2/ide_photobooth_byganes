# LAPORAN PRAKTIKUM: ANALISIS BUG TRACKING MENGGUNAKAN GITHUB ISSUES
**MODUL 10 - SOFTWARE QUALITY ASSURANCE & PROJECT MANAGEMENT**

---

## 📌 IDENTITAS MAHASISWA
* **Nama**   : Ganes Gemi Putra
* **NIM**    : 2311104075
* **Kelas**  : SE-07-02
* **Dosen**  : ARIF AMRULLOH S.Kom M.Kom
* **Modul**  : Modul 10 - Analisis Bug Tracking Menggunakan GitHub Issues
* **Repositori Target:** [ide_photobooth_byganes](https://github.com/GANES2/ide_photobooth_byganes)
* **URL Repositori:** `https://github.com/GANES2/ide_photobooth_byganes`

---

## BAB I: PENDAHULUAN

### 1.1 Latar Belakang
Dalam siklus hidup pengembangan perangkat lunak (*Software Development Life Cycle* atau SDLC), kehadiran bug (cacat program) merupakan hal yang tidak dapat dihindari. Munculnya bug dapat dipicu oleh kesalahan logika pemrograman, ketidaksesuaian antarmuka, hingga perbedaan lingkungan eksekusi (browser, sistem operasi, hardware).

Tanpa adanya sistem pencatatan yang baik, laporan bug seringkali hilang atau terlupakan, sehingga menurunkan kualitas produk akhir. Oleh karena itu, diperlukan sistem pelacakan bug (*bug tracking*) yang terstruktur. Fitur **GitHub Issues** hadir sebagai solusi terintegrasi yang memudahkan tim pengembang untuk mendokumentasikan, melacak, memprioritaskan, dan menyelesaikan bug langsung berdampingan dengan kode sumber repositori.

### 1.2 Tujuan Praktikum
1. Memahami konsep dasar dan pentingnya sistem *bug tracking* dalam siklus pengembangan perangkat lunak.
2. Mampu menganalisis potensi bug/kesalahan pada aplikasi web berbasis React (studi kasus proyek: Ide Photobooth).
3. Mampu mendokumentasikan dan mengelola laporan bug secara sistematis melalui fitur GitHub Issues.

### 1.3 Manfaat Praktikum
1. Mahasiswa dapat mensimulasikan alur kerja tim Quality Assurance (QA) dalam mendeteksi dan melaporkan cacat produk.
2. Meningkatkan kemampuan kolaborasi teknis melalui platform kontrol versi GitHub.
3. Memahami standar dokumentasi pelaporan bug (bug report) yang baik untuk memudahkan kerja tim developer.

---

## BAB II: DASAR TEORI

### 2.1 Pengertian Bug
**Bug** adalah suatu kesalahan, cacat, kegagalan, atau eror dalam program komputer yang menyebabkan aplikasi menghasilkan output yang salah, berperilaku di luar ekspektasi, atau mengalami crash (berhenti mendadak). 

### 2.2 Pengertian Bug Tracking
**Bug Tracking** (Pelacakan Bug) adalah proses pemantauan siklus hidup suatu bug dari sejak dilaporkan pertama kali, dianalisis, diperbaiki oleh tim developer, diuji ulang oleh tim QA, hingga ditutup (*closed*) setelah dinyatakan selesai.

### 2.3 Pengertian GitHub Issues
**GitHub Issues** adalah sistem manajemen tugas (*task management*) dan pelacakan isu yang terintegrasi langsung di dalam setiap repositori GitHub. GitHub Issues memungkinkan pengembang untuk membuat tiket diskusi untuk mendokumentasikan bug, merencanakan fitur baru (*enhancements*), atau mencatat tugas-tugas proyek.

### 2.4 Manfaat GitHub Issues dalam Pengembangan Software
1. **Keterkaitan Kode:** Isu dapat dihubungkan langsung ke komit (*commit*), cabang (*branch*), atau permintaan penggabungan kode (*Pull Request*).
2. **Kategorisasi dengan Label:** Menyediakan sistem label bawaan (seperti `bug`, `enhancement`, `question`) serta kemampuan membuat label kustom untuk menentukan tingkat keparahan (*priority*).
3. **Penugasan yang Jelas (*Assignee*):** Isu dapat ditugaskan langsung ke anggota tim tertentu yang bertanggung jawab menyelesaikannya.
4. **Otomatisasi Penutupan Isu:** Isu dapat ditutup secara otomatis dari pesan komit menggunakan kata kunci tertentu (misalnya: `Fixes #3`).

---

## BAB III: PEMBAHASAN

### 3.1 Deskripsi Repository Aplikasi
Repositori yang digunakan untuk praktikum ini adalah repositori pribadi dengan nama **`ide_photobooth_byganes`**.
* **Teknologi:** ReactJS (React 18), Vite, HTML5 Canvas, React-Webcam, Tailwind CSS, Framer Motion, dan Lucide React.
* **Fungsi Aplikasi:** Aplikasi photobooth interaktif berbasis web yang menangkap gambar pengguna melalui kamera laptop/PC, mengolahnya dengan filter retro, memasukkannya ke dalam format layout pilihan (koran, Purwokerto, The 1975, strip), dan mengekspor hasilnya sebagai gambar strip photobooth digital.

### 3.2 Analisis Bug pada Aplikasi
Berdasarkan pemeriksaan struktur kode dan uji coba pada repositori `ide_photobooth_byganes`, diidentifikasi 3 potensi bug sebagai berikut:

1. **Bug Kamera (Webcam Permission Denied):**
   * *Masalah:* Tidak ada penanganan visual apabila pengguna menolak (*deny*) izin akses kamera. Aplikasi hanya menampilkan layar hitam kosong tanpa memberi pesan instruksi kepada pengguna.
2. **Bug Kesiapan Kamera (Tombol Aktif Sebelum Kamera Siap):**
   * *Masalah:* Tombol "START" untuk mengambil foto sudah aktif dan dapat diklik oleh pengguna saat aplikasi baru dimuat, meskipun webcam masih dalam proses inisialisasi (belum siap).
3. **Bug Tampilan Mobile (Responsivitas Halaman):**
   * *Masalah:* Tata letak grid antarmuka utama dan elemen torn-paper bergeser atau terpotong pada resolusi layar perangkat seluler dengan lebar di bawah 640px.

### 3.3 Langkah-langkah Membuat Issue di GitHub
Langkah-langkah untuk mencatat bug di atas ke dalam GitHub Issues:
1. Buka peramban dan akses alamat repositori: `https://github.com/GANES2/ide_photobooth_byganes`.
2. Klik tab **"Issues"** yang terletak di menu bar bagian atas repositori.
3. Klik tombol hijau **"New issue"** di sebelah kanan.
4. Isi bagian **Title** dengan nama bug yang ringkas namun deskriptif.
5. Isi bagian **Write** (Deskripsi) menggunakan format standar: Deskripsi, Langkah Reproduksi (*Steps to Reproduce*), Hasil yang Diharapkan (*Expected Result*), dan Hasil Aktual (*Actual Result*).
6. Di panel kanan (sidebar), kategori bug dapat ditandai dengan label `bug`. Namun, apabila label repository belum dikonfigurasi, kategori bug dituliskan secara manual pada deskripsi issue.
7. Klik tombol **"Submit new issue"** untuk menerbitkan laporan.

---

### 3.4 Contoh Detail Laporan Bug Issue yang Dibuat

Berikut adalah rincian teks yang dimasukkan pada form GitHub Issues untuk ketiga bug tersebut:

#### 🟢 Issue 1: Layar Hitam Saat Izin Kamera Ditolak (Webcam Permission Denied)
* **Title:** `[Bug] Layar Hitam Tanpa Feedback Saat Izin Kamera Ditolak (Webcam Permission Denied)`
* **Description:**
  ```markdown
  ### 📝 Deskripsi Bug
  Ketika pengguna memilih tombol "Deny" atau menolak akses kamera saat pertama kali membuka aplikasi, halaman photobooth hanya menampilkan kotak hitam kosong tanpa pesan error atau instruksi bagi pengguna.

  ### 🧪 Langkah Reproduksi (Steps to Reproduce)
  1. Bersihkan izin situs (site permissions) untuk kamera di browser.
  2. Muat ulang halaman aplikasi.
  3. Ketika browser memunculkan dialog permintaan akses kamera, klik "Deny" (Tolak).

  ### 🎯 Expected Result
  Aplikasi mendeteksi penolakan izin kamera dan menampilkan teks peringatan:
  "Akses kamera ditolak. Silakan aktifkan izin kamera di pengaturan browser Anda untuk melanjutkan."

  ### ❌ Actual Result
  Aplikasi hanya menampilkan kotak hitam polos (blank screen) tanpa feedback visual apapun.
  ```

#### 🟢 Issue 2: Tombol Ambil Foto Tetap Aktif Ketika Kamera Belum Siap Digunakan
* **Title:** `[Bug] Tombol ambil foto tetap aktif ketika kamera belum siap digunakan`
* **Description:**
  ```markdown
  ### 📝 Deskripsi Bug
  Saat aplikasi baru saja dimuat, tombol "START" untuk mengambil foto langsung berada dalam status aktif dan dapat diklik oleh pengguna, meskipun komponen Webcam masih memuat (loading) dan kamera belum siap memancarkan gambar.

  ### 🧪 Langkah Reproduksi (Steps to Reproduce)
  1. Buka aplikasi photobooth.
  2. Sebelum gambar preview kamera muncul di layar (saat proses inisialisasi), klik tombol "START".

  ### 🎯 Expected Result
  Tombol "START" dinonaktifkan (disabled) atau menampilkan teks "Loading Camera..." hingga webcam benar-benar siap memotret.

  ### ❌ Actual Result
  Sesi hitungan mundur dimulai meskipun kamera belum memancarkan gambar, sehingga menghasilkan gambar capture kosong/hitam.
  ```

#### 🟢 Issue 3: Tampilan Aplikasi Photobooth Tidak Responsif Pada Layar Mobile
* **Title:** `[Bug] Tampilan aplikasi photobooth tidak responsif pada layar mobile`
* **Description:**
  ```markdown
  ### 📝 Deskripsi Bug
  Tata letak (layout) grid utama dan dekorasi torn-paper mengalami pergeseran bentuk (*layout shift*) dan terpotong pada resolusi layar perangkat seluler di bawah 640px.

  ### 🧪 Langkah Reproduksi (Steps to Reproduce)
  1. Jalankan aplikasi photobooth.
  2. Klik kanan -> Inspect Element pada browser.
  3. Ubah resolusi tampilan ke mode mobile (misalnya: iPhone 12 Pro dengan lebar 390px).

  ### 🎯 Expected Result
  Antarmuka beradaptasi secara dinamis (responsif) menggunakan kolom vertikal tunggal yang proporsional.

  ### ❌ Actual Result
  Tampilan sidebar menumpuk dan tombol aksi terpotong di bagian bawah halaman.
  ```

---

## BAB IV: HASIL DAN ANALISIS

### 4.1 Daftar Issue yang Berhasil Dibuat
Berikut adalah rangkuman daftar tiket masalah (Issues) yang telah didaftarkan pada repositori GitHub:

| No. Issue | Judul Bug | Kategori / Label | Status | Assignee |
| :---: | :--- | :---: | :---: | :---: |
| **#1** | [Bug] Layar Hitam Tanpa Feedback Saat Izin Kamera Ditolak | Belum ditentukan | **Open** | Belum ditentukan |
| **#2** | [Bug] Tombol ambil foto tetap aktif ketika kamera belum siap digunakan | Belum ditentukan | **Open** | Belum ditentukan |
| **#3** | [Bug] Tampilan aplikasi photobooth tidak responsif pada layar mobile | Belum ditentukan | **Open** | Belum ditentukan |

*Catatan: Kategori bug dituliskan pada deskripsi issue karena label repository belum dikonfigurasi pada pengaturan GitHub, serta bagian Assignee diatur ke 'Belum ditentukan' (No one) karena belum dilakukan penetapan developer secara formal.*

### 4.2 Analisis Bug & Dampaknya pada Pengalaman Pengguna (UX)
1. **Bug Layar Hitam (Webcam Denied):** Bug ini berkategori **kritis** karena menghalangi fungsi inti aplikasi. Pengguna awam akan mengira aplikasi rusak tanpa tahu bahwa penyebabnya adalah masalah izin kamera browser.
2. **Bug Kesiapan Kamera:** Bug ini berkategori **sedang**. Mengakibatkan eror fungsionalitas di mana alur hitungan mundur berjalan tanpa gambar masukan, menghasilkan gambar strip yang rusak.
3. **Bug Tampilan Mobile:** Bug ini berkategori **minor**. Masalah ini mengganggu keindahan estetika (*visual bug*) dan menyulitkan pengguna perangkat mobile untuk menekan tombol aksi secara nyaman.

---

## BAB V: KESIMPULAN

### 5.1 Kesimpulan
Dari praktikum Modul 10 ini, dapat disimpulkan bahwa **GitHub Issues** adalah alat yang sangat praktis dan efektif untuk merekam dan memantau siklus hidup bug secara transparan. Integrasi yang baik antara laporan masalah dan repositori kode mempermudah koordinasi perbaikan.

### 5.2 Manfaat Bug Tracking bagi Tim Pengembang
* **Transparansi Kerja:** Seluruh tim mengetahui status bug terkini dan prioritas perbaikan yang harus didahulukan.
* **Format Terstandar:** Menghindari kebingungan antar developer karena setiap laporan bug memiliki langkah reproduksi yang jelas.
* **Efisiensi Kolaborasi:** Mencegah pengerjaan berulang untuk bug yang sama.

---

## LAMPIRAN: BUKTI SCREENSHOT GITHUB ISSUES

Berikut adalah bagian penempatan bukti dokumentasi screenshot proses pembuatan dan daftar isu pada GitHub:

### 1. Screenshot Halaman Repositori Utama
*(Menunjukkan repositori `ide_photobooth_byganes` dengan tab **Issues** yang menyala)*
> **[TEMPELKAN SCREENSHOT REPOSITORI UTAMA DI SINI]**

### 2. Screenshot Halaman Form "New Issue"
*(Menunjukkan proses pengisian judul dan deskripsi bug pada formulir GitHub)*
> **[TEMPELKAN SCREENSHOT FORM NEW ISSUE DI SINI]**

### 3. Screenshot Issue yang Berhasil Terbuat (Detail View)
*(Menunjukkan detail issue yang sudah sukses tersimpan di GitHub)*
> **[TEMPELKAN SCREENSHOT ISSUE DETAIL DI SINI]**

### 4. Screenshot Daftar Issues (List View)
*(Menunjukkan tab Issues utama yang berisi daftar 3 isu dengan status **Open**)*
> **[TEMPELKAN SCREENSHOT DAFTAR ISSUES DI SINI]**
