# LAPORAN PRAKTIKUM: ANALISIS BUG TRACKING MENGGUNAKAN GITHUB ISSUES
**MODUL 10 - SOFTWARE QUALITY ASSURANCE & PROJECT MANAGEMENT**

---

## 📌 IDENTITAS MAHASISWA
* **Nama:** Ganes Gemi Putra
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
* **Teknologi:** ReactJS (React 18), Vite, HTML5 Canvas, React-Webcam, Tailwind CSS (untuk styling komponen UI), Framer Motion (untuk animasi), dan Lucide React (untuk ikon).
* **Fungsi Aplikasi:** Aplikasi photobooth interaktif berbasis web yang menangkap gambar pengguna melalui kamera laptop/PC, mengolahnya dengan filter retro, memasukkannya ke dalam format layout pilihan (koran, Purwokerto, The 1975, strip), dan mengekspor hasilnya sebagai gambar strip photobooth digital.

### 3.2 Analisis Bug pada Aplikasi
Berdasarkan pemeriksaan struktur kode pada repositori `ide_photobooth_byganes` (khususnya berkas `src/App.jsx` dan `src/utils/canvasGenerator.js`), diidentifikasi 3 potensi bug kritis sebagai berikut:

1. **Bug Kamera (Webcam Permission Denied):**
   * *Masalah:* Tidak ada penanganan visual apabila pengguna menolak (*deny*) izin akses kamera. Aplikasi hanya menampilkan layar hitam kosong tanpa memberi pesan instruksi kepada pengguna.
2. **Bug Suara di Mobile Browser (AudioContext Blocked):**
   * *Masalah:* Efek suara hitungan mundur (*beep*) dan suara potret (*shutter*) tidak berbunyi di browser iOS Safari / Android Chrome karena adanya kebijakan peramban seluler yang memblokir inisialisasi AudioContext otomatis sebelum ada gestur klik dari pengguna.
3. **Bug Canvas Generator Freeze (Gambar Peta Purwokerto 404):**
   * *Masalah:* Saat mencetak layout "Purwokerto", fungsi kanvas mencari berkas `/purwokerto_map.png`. Jika gambar tersebut tidak ada di folder `/public/`, Promise menggantung selamanya tanpa memicu error UI, sehingga aplikasi membeku (*freeze*).

### 3.3 Langkah-langkah Membuat Issue di GitHub
Langkah-langkah untuk mencatat bug di atas ke dalam GitHub Issues:
1. Buka peramban dan akses alamat repositori: `https://github.com/GANES2/ide_photobooth_byganes`.
2. Klik tab **"Issues"** yang terletak di menu bar bagian atas repositori.
3. Klik tombol hijau **"New issue"** di sebelah kanan.
4. Isi bagian **Title** dengan nama bug yang ringkas namun deskriptif.
5. Isi bagian **Write** (Deskripsi) menggunakan format standar: Deskripsi, Langkah Reproduksi (*Steps to Reproduce*), Hasil yang Diharapkan (*Expected Result*), dan Hasil Aktual (*Actual Result*).
6. Di panel kanan (sidebar), klik **Labels** dan pilih label merah bertuliskan **`bug`**.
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

  ### 🏷️ Label
  `bug`
  ```

#### 🟢 Issue 2: Efek Suara Tidak Berbunyi di Browser Mobile (AudioContext Blocked)
* **Title:** `[Bug] Efek Suara (Shutter & Beep) Tidak Berbunyi di Browser Mobile (AudioContext Autoplay Policy)`
* **Description:**
  ```markdown
  ### 📝 Deskripsi Bug
  Efek suara hitungan mundur (beep) dan jepretan (shutter sound) tidak terdengar pada peramban perangkat seluler (seperti Safari di iOS atau Chrome di Android).

  ### 🧪 Langkah Reproduksi (Steps to Reproduce)
  1. Akses aplikasi photobooth melalui handphone (iOS/Android).
  2. Langsung klik tombol "START" tanpa melakukan interaksi lain terlebih dahulu.
  3. Tunggu hitungan mundur.

  ### 🎯 Expected Result
  Suara hitungan mundur berbunyi "beep" dan berbunyi suara shutter saat memotret.

  ### ❌ Actual Result
  Sesi foto berjalan normal namun suara tidak terdengar sama sekali. Di konsol muncul peringatan:
  "The AudioContext was not allowed to start. It must be resumed after a user gesture on the page."

  ### 🏷️ Label
  `bug`
  ```

#### 🟢 Issue 3: Canvas Freeze Saat Menggunakan Layout Purwokerto (purwokerto_map.png 404 Error)
* **Title:** `[Bug] Canvas Freeze Saat Menggunakan Layout Purwokerto (purwokerto_map.png 404 Error)`
* **Description:**
  ```markdown
  ### 📝 Deskripsi Bug
  Ketika pengguna memilih layout "Purwokerto" dan menekan tombol cetak, proses konversi kanvas macet dan UI membeku (tidak menghasilkan gambar cetak).

  ### 🧪 Langkah Reproduksi (Steps to Reproduce)
  1. Jalankan aplikasi secara lokal.
  2. Pilih menu layout "Purwokerto" di sidebar.
  3. Klik tombol "START" untuk memulai sesi pemotretan hingga selesai.

  ### 🎯 Expected Result
  Proses kanvas selesai dan menghasilkan gambar photobooth (baik dengan peta terlampir maupun menggunakan gambar kosong sebagai cadangan).

  ### ❌ Actual Result
  Aplikasi mengalami freeze setelah pemotretan selesai karena error 404 saat memuat aset `/purwokerto_map.png` yang menggantung Promise pemrosesan kanvas selamanya.

  ### 🏷️ Label
  `bug`
  ```

---

## BAB IV: HASIL DAN ANALISIS

### 4.1 Daftar Issue yang Berhasil Dibuat
Berikut adalah rangkuman daftar tiket masalah (Issues) yang telah didaftarkan pada repositori GitHub:

| No. Issue | Judul Bug | Prioritas | Status | Assignee |
| :---: | :--- | :---: | :---: | :---: |
| **#1** | Layar Hitam Tanpa Feedback Saat Izin Kamera Ditolak | Tinggi | **Open** | `@GANES2` |
| **#2** | Efek Suara Tidak Berbunyi di Browser Mobile | Rendah | **Open** | `@GANES2` |
| **#3** | Canvas Freeze Saat Menggunakan Layout Purwokerto | Tinggi | **Open** | `@GANES2` |

### 4.2 Analisis Bug & Dampaknya pada Pengalaman Pengguna (UX)
1. **Bug Layar Hitam (Webcam Denied):** Bug ini berkategori **kritis** karena menghalangi fungsi inti aplikasi. Pengguna awam akan mengira aplikasi rusak tanpa tahu bahwa penyebabnya adalah masalah izin kamera.
2. **Bug Suara Mobile Browser:** Bug ini berkategori **minor**. Aplikasi masih dapat digunakan untuk berfoto, namun hilangnya efek suara mengurangi nuansa retro/interaktif yang menjadi keunggulan aplikasi.
3. **Bug Canvas Freeze:** Bug ini berkategori **mayor/tinggi**. Kegagalan memuat satu aset gambar (`purwokerto_map.png`) tidak seharusnya menghentikan seluruh proses *canvas generation*. Akibat bug ini, pengguna tidak bisa menyimpan hasil photobooth mereka saat memilih layout Purwokerto.

---

## BAB V: KESIMPULAN

### 5.1 Kesimpulan
Dari praktikum Modul 10 ini, dapat disimpulkan bahwa **GitHub Issues** adalah alat yang sangat efektif dan mudah digunakan untuk manajemen pelacakan bug (*bug tracking*). Sistem ini membantu menyatukan proses pelaporan masalah dengan proses modifikasi kode secara terpadu.

### 5.2 Manfaat Bug Tracking bagi Tim Pengembang
* **Transparansi Kerja:** Seluruh tim mengetahui bug apa saja yang sedang aktif dan siapa yang bertanggung jawab menyelesaikannya.
* **Mencegah Duplikasi Laporan:** Developer dapat melihat apakah suatu bug sudah pernah dilaporkan atau sedang diperbaiki oleh rekan setim.
* **Perbaikan Lebih Cepat:** Format laporan bug yang terstandar (memiliki reproduksi, expected, dan actual result) mempercepat proses pencarian letak kesalahan kode.

---

## LAMPIRAN: PANDUAN PENGAMBILAN SCREENSHOT UNTUK MAHASISWA

> 💡 **Petunjuk untuk Mahasiswa:**
> Silakan buka repositori Anda di browser, buatlah ketiga Issue di atas secara manual di menu **Issues** repositori GitHub Anda, kemudian ambil screenshot pada bagian-bagian berikut untuk ditempelkan pada laporan fisik Anda:
>
> 1. **Screenshot Halaman Repositori Utama:** Tunjukkan repositori `ide_photobooth_byganes` dengan tab **Issues** yang menyala.
> 2. **Screenshot Halaman "New Issue" (Formulir Pengisian):** Saat Anda menyalin draf isi Issue di atas ke formulir GitHub.
> 3. **Screenshot Issue yang Berhasil Terbuat (Detail View):** Tampilan setelah klik "Submit new issue" (menunjukkan ID issue `#1`, `#2`, atau `#3`).
> 4. **Screenshot Daftar Issues (List View):** Tampilan tab **Issues** utama yang menunjukkan daftar ketiga bug yang berstatus **Open** dengan label berwarna merah `bug`.
