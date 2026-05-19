# Laporan Analisis Bug Tracking Menggunakan GitHub Issues
**Modul 10: Software Quality Assurance & Project Management**

---

## 📌 Identitas Laporan
* **Mata Kuliah / Modul:** Modul 10 - Analisis Bug Tracking & Penjaminan Kualitas Perangkat Lunak
* **Nama Project:** Ide Photobooth Web Application
* **Repository Target:** [ide_photobooth_byganes](https://github.com/GANES2/ide_photobooth_byganes)
* **Status Evaluasi:** Simulasi & Implementasi Alur Pelacakan Bug

---

## 1. Ringkasan Modul: Konsep & Pentingnya Bug Tracking

### 1.1 Apa itu Bug Tracking?
**Bug Tracking** (Pelacakan Kutu/Cacat) adalah proses sistematis untuk menemukan, mencatat, memprioritaskan, menetapkan, dan memantau siklus hidup bug (defect) dari saat ditemukan hingga diperbaiki dan diverifikasi oleh tim penguji.

Siklus hidup bug yang ideal mengikuti alur berikut:
```mermaid
graph TD
    A[Bug Ditemukan / Dilaporkan] --> B[Status: NEW / OPEN]
    B --> C[Dianalisis & Ditetapkan ke Developer]
    C --> D[Status: IN PROGRESS / Sedang Diperbaiki]
    D --> E[Status: RESOLVED / Selesai Diperbaiki]
    E --> F[Diverifikasi oleh QA/Tester]
    F -->|Lolos Verifikasi| G[Status: CLOSED]
    F -->|Gagal/Masih Bug| B
```

### 1.2 Mengapa Perlu Menggunakan GitHub Issues?
GitHub Issues adalah fitur bawaan dari platform kolaborasi GitHub yang berfungsi sebagai sistem pelacakan isu (*Issue Tracking System*). Fitur ini sangat disukai oleh tim pengembang karena:
1. **Terintegrasi Penuh dengan Kode Sumber:** Isu dapat langsung dikaitkan dengan baris kode, komit (*commit*), cabang (*branch*), dan *Pull Request (PR)* tertentu.
2. **Kolaboratif:** Mendukung diskusi antarpengembang, penyebutan anggota tim (*mentoring* menggunakan `@username`), dan notifikasi real-time.
3. **Pelabelan Dinamis:** Penggunaan label untuk mengkategorikan isu berdasarkan tipe (bug, peningkatan, dokumentasi) dan tingkat keparahan (high, medium, low priority).
4. **Otomatisasi:** Mendukung kata kunci penutup otomatis seperti `Fixes #IssueNumber` atau `Closes #IssueNumber` pada pesan commit atau Pull Request.

---

## 2. Hubungan dengan Repository Kode Program

### Apakah Perlu Repository Kode Program?
**Ya, repositori kode program mutlak diperlukan.** GitHub Issues merupakan bagian tak terpisahkan dari repositori GitHub. Fitur ini dirancang khusus untuk melekat pada repositori agar seluruh siklus perbaikan kode (mulai dari penulisan kode baru hingga penggabungan perubahan) dapat didokumentasikan dan dilacak secara historis berdampingan dengan basis kode terkait.

---

## 3. Cara Penambahan Bug Issues di GitHub Issues (Langkah demi Langkah)

Berikut adalah panduan lengkap cara menambahkan bug report baru pada repositori **`ide_photobooth_byganes`**:

### Langkah 1: Akses Menu Issues pada Repositori GitHub
1. Buka peramban (*web browser*) dan navigasikan ke alamat repositori: `https://github.com/GANES2/ide_photobooth_byganes`.
2. Pada bar navigasi utama repositori (di bawah nama repositori), klik tab **"Issues"** (ikon lingkaran kecil dengan titik di tengah).
3. Jika tab "Issues" tidak muncul, Anda dapat mengaktifkannya melalui menu **Settings > General > Features > Centang pilihan "Issues"**.

### Langkah 2: Buat Issue Baru (New Issue)
1. Klik tombol hijau bertuliskan **"New issue"** di pojok kanan atas halaman.
2. Anda akan disuguhkan halaman pengisian form isu.

### Langkah 3: Tulis Laporan Bug dengan Format Profesional
Laporan bug yang baik harus informatif agar tim pengembang dapat dengan mudah mereproduksi masalah tanpa perlu bertanya kembali. Gunakan struktur template berikut di kolom deskripsi:

```markdown
### 📝 Deskripsi Bug
Deskripsi singkat mengenai masalah yang terjadi di aplikasi.

### 🧪 Langkah untuk Mereproduksi (Steps to Reproduce)
1. Buka aplikasi photobooth di browser.
2. Klik tombol "START" untuk memulai sesi pengambilan foto.
3. Tunggu hingga hitungan mundur selesai.
4. Perhatikan apa yang terjadi saat proses pemrosesan kanvas (layout).

### 🎯 Perilaku yang Diharapkan (Expected Behavior)
Apa yang seharusnya terjadi secara normal.

### ❌ Perilaku Aktual (Actual Behavior)
Apa kegagalan atau kejanggalan yang justru terjadi.

### 💻 Detail Lingkungan (Environment)
- **OS:** macOS / Windows / Android
- **Browser:** Google Chrome (v124) / Safari (v17)
- **Node.js Version:** v20.x

### 📎 Lampiran / Tangkapan Layar (Screenshots/Logs)
[Tarik dan taruh (drag & drop) gambar/video bukti bug di sini]
```

### Langkah 4: Isi Metadata di Panel Kanan (Sidebar)
Sebelum mengirimkan isu, atur parameter berikut pada panel di sebelah kanan layar:
* **Assignees:** Tunjuk pengembang yang bertanggung jawab untuk menyelesaikan bug ini (contoh: `@GANES2`).
* **Labels:** Pilih label **`bug`** (untuk mendandakan cacat kode) dan tambahkan label prioritas (misalnya: `high-priority` jika menghalangi alur utama).
* **Projects / Milestones:** Masukkan ke dalam papan Kanban atau target rilis jika ada.

### Langkah 5: Kirimkan Issue
Klik tombol **"Submit new issue"**. Isu sekarang telah aktif dan memiliki ID unik (misalnya: `#1`).

---

## 4. Simulasi Analisis Bug Tracking pada Repository `ide_photobooth_byganes`

Berdasarkan analisis arsitektur kode pada repository `ide_photobooth_byganes` yang berbasis React, Vite, HTML5 Canvas, dan Webcam API, berikut adalah **3 simulasi bug nyata** yang dapat dilaporkan dan dilacak menggunakan GitHub Issues:

### Bug #1: Kegagalan Inisialisasi Kamera (Webcam Permission Denied)
* **Kategori:** *Critical Bug (Blokir Fitur Utama)*
* **Deskripsi:** Pengguna yang menolak izin akses kamera (*camera permission*) saat pertama kali membuka aplikasi hanya disajikan layar hitam kosong tanpa adanya feedback atau pesan peringatan yang komunikatif. Hal ini membingungkan pengguna awam.
* **Tangkapan Kode Terkait (`src/App.jsx`):**
  ```jsx
  <Webcam 
    audio={false} 
    ref={webcamRef} 
    screenshotFormat="image/png" 
    className={`w-full h-full object-cover mirror transition-all duration-700 ${currentFilter.class}`} 
  />
  ```
* **Langkah Penyelesaian / Perbaikan:**
  Menambahkan prop handler `onUserMediaError` pada komponen `<Webcam>` untuk menangkap kegagalan izin akses kamera dan mengubah state UI untuk menampilkan instruksi pengaktifan izin kamera secara eksplisit.
  ```jsx
  const [cameraError, setCameraError] = useState(false);
  // ...
  <Webcam 
    onUserMediaError={() => setCameraError(true)}
    // ...
  />
  ```

---

### Bug #2: Kebijakan Autoplay Audio di Browser Mobile (AudioContext Blocked)
* **Kategori:** *Medium Bug (Masalah UX & Fungsionalitas Efek)*
* **Deskripsi:** Efek suara hitungan mundur (*beep*) dan suara potret (*shutter sound*) tidak terdengar pada peramban perangkat seluler (iOS Safari & Android Chrome). Hal ini disebabkan oleh aturan ketat *Autoplay Policy* peramban modern yang melarang inisialisasi `AudioContext` sebelum adanya interaksi pengguna yang tervalidasi (seperti klik tombol).
* **Tangkapan Kode Terkait (`src/App.jsx`):**
  ```jsx
  const playSound = (type) => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      // ...
    } catch (e) {
      console.error("Audio error", e);
    }
  };
  ```
* **Langkah Penyelesaian / Perbaikan:**
  Melakukan *resume* atau menginisialisasi `AudioContext` secara global saat pengguna pertama kali menekan tombol **"START"** (yang merupakan interaksi pengguna yang sah), sehingga peramban memperbolehkan pemutaran audio di sepanjang sesi pengambilan gambar.

---

### Bug #3: Gambar Peta Purwokerto (`purwokerto_map.png`) Gagal Dimuat pada Layout Purwokerto (Error 404)
* **Kategori:** *Major Bug (Fitur Berfungsi Sebagian)*
* **Deskripsi:** Ketika pengguna memilih layout "Purwokerto" dan menekan tombol cetak, proses konversi kanvas macet (*freeze*) dan tidak merespons. Analisis konsol menunjukkan error `GET http://localhost:5173/purwokerto_map.png 404 (Not Found)` karena aset gambar peta belum diletakkan di dalam folder `/public/`. Karena Promise `mapImg.onload` tidak pernah terpanggil (dan tidak di-handle oleh `onerror`), alur eksekusi `Promise` menggantung selamanya.
* **Tangkapan Kode Terkait (`src/utils/canvasGenerator.js`):**
  ```javascript
  const mapImg = new Image(); 
  mapImg.src = '/purwokerto_map.png'; 
  await new Promise(r => { 
    mapImg.onload = () => { ctx.drawImage(mapImg, 500, 1160, 310, 310); r(); }; 
    mapImg.onerror = r; // Catatan: Jika error, resolve (r) terpanggil tapi tanpa menggambar peta
  });
  ```
* **Langkah Penyelesaian / Perbaikan:**
  1. Memastikan file `purwokerto_map.png` disalin ke dalam direktori `/public/` di dalam proyek.
  2. Memperbaiki penanganan `mapImg.onerror` pada generator kanvas agar memberikan gambar pengganti (*fallback layout*) atau setidaknya me-resolve Promise dengan log peringatan agar UI aplikasi tidak membeku.

---

## 5. Kesimpulan
Implementasi analisis Bug Tracking menggunakan **GitHub Issues** pada proyek **`ide_photobooth_byganes`** terbukti mempermudah siklus pengembangan produk. Dengan mencatat setiap temuan (seperti masalah webcam, kebijakan audio browser seluler, dan ketersediaan aset gambar) ke dalam tiket Issue, tim developer dapat bekerja dengan arah yang jelas, terdokumentasi dengan baik, dan meminimalisir risiko terulangnya bug yang sama di masa mendatang.
