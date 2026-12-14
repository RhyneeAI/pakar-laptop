# Draf Basis Pengetahuan — Sistem Pakar Diagnosis Kerusakan Laptop (Certainty Factor)

> **Status:** DRAF v0.5 — nilai MB/MD masih berupa estimasi awal berdasarkan referensi umum dan **wajib divalidasi oleh pakar/teknisi** sebelum dipakai sebagai data final.

Dokumen ini adalah sumber kebenaran (*single source of truth*) untuk data yang diimplementasikan ke `src/data/knowledgeBase.js`. Setiap perubahan data sebaiknya diubah di sini dulu, lalu disinkronkan ke kode.

---

## 1. Data Kerusakan (Hipotesis)

| Kode | Nama Kerusakan | Kategori | Deskripsi Singkat |
|------|----------------|----------|-------------------|
| K01 | Kerusakan RAM | Hardware | Modul memori rusak, kotor, atau tidak terpasang dengan baik. |
| K02 | Kerusakan Hard Disk / SSD | Hardware | Media penyimpanan mengalami bad sector, aus, atau gagal terbaca. |
| K03 | Kerusakan Baterai & Adaptor | Hardware | Baterai menurun kapasitasnya/rusak/menggembung, atau adaptor (charger) tidak menyalurkan daya. |
| K04 | Kerusakan Motherboard | Hardware | Komponen papan utama (IC, jalur, chip power/charging) mengalami kerusakan. |
| K05 | Kerusakan Layar LCD | Hardware | Panel LCD, backlight, atau kabel fleksibel layar bermasalah. |
| K06 | Kerusakan Sistem Pendingin | Hardware | Kipas, heatsink, atau thermal paste tidak bekerja optimal. |
| K07 | Kerusakan Sistem Operasi | Software | Sistem operasi korup, gagal boot, konflik driver, atau terinfeksi malware. |

---

## 2. Data Gejala

| Kode | Gejala |
|------|--------|
| G01 | Laptop tidak menyala sama sekali saat tombol power ditekan |
| G02 | Laptop menyala (lampu indikator/kipas hidup) tetapi layar tidak menampilkan apa pun |
| G03 | Terdengar bunyi *beep* berulang saat laptop dinyalakan |
| G04 | Sering muncul *Blue Screen of Death* (BSOD) |
| G05 | Laptop sering *restart* sendiri secara tiba-tiba |
| G06 | Kapasitas RAM yang terbaca lebih kecil dari seharusnya |
| G07 | Terdengar bunyi klik/berdetak dari dalam laptop |
| G08 | Proses *booting* sangat lama |
| G09 | Muncul pesan *"No bootable device"* / *"Operating system not found"* |
| G10 | File sering hilang, rusak, atau tidak bisa dibuka |
| G11 | Baterai cepat habis atau persentasenya turun drastis |
| G12 | Laptop hanya bisa menyala jika charger terpasang |
| G13 | Baterai tidak mengisi daya / lampu indikator charging tidak menyala saat charger terpasang |
| G14 | Baterai menggembung (casing bawah atau touchpad terangkat) |
| G15 | Port USB, audio, atau perangkat bawaan lain tidak berfungsi |
| G16 | Laptop pernah terkena cairan atau tercium bau hangus |
| G17 | Muncul garis vertikal/horizontal pada layar |
| G18 | Layar sangat gelap, tetapi gambar samar terlihat saat disenter |
| G19 | Layar retak, terdapat bercak "bocor tinta", atau *dead pixel* |
| G20 | Laptop terasa sangat panas |
| G21 | Kipas berbunyi kasar/berisik atau tidak berputar sama sekali |
| G22 | Laptop mati sendiri saat menjalankan aplikasi berat |
| G23 | Laptop terjebak *boot loop* / gagal masuk ke desktop |
| G24 | Sering muncul pesan error sistem, aplikasi *crash*, atau program asing/*pop-up* |

---

## 3. Aturan & Nilai Keyakinan Pakar (MB, MD, CF)

Rumus: **CF<sub>pakar</sub> = MB − MD**

### K01 — Kerusakan RAM
| Gejala | MB | MD | CF |
|--------|----|----|----|
| G02 | 0.8 | 0.1 | 0.7 |
| G03 | 0.9 | 0.1 | 0.8 |
| G04 | 0.7 | 0.1 | 0.6 |
| G05 | 0.6 | 0.2 | 0.4 |
| G06 | 0.9 | 0.0 | 0.9 |

### K02 — Kerusakan Hard Disk / SSD
| Gejala | MB | MD | CF |
|--------|----|----|----|
| G04 | 0.5 | 0.2 | 0.3 |
| G07 | 0.9 | 0.1 | 0.8 |
| G08 | 0.6 | 0.2 | 0.4 |
| G09 | 0.9 | 0.1 | 0.8 |
| G10 | 0.8 | 0.1 | 0.7 |

### K03 — Kerusakan Baterai & Adaptor
| Gejala | MB | MD | CF |
|--------|----|----|----|
| G01 | 0.7 | 0.1 | 0.6 |
| G11 | 0.8 | 0.1 | 0.7 |
| G12 | 0.9 | 0.1 | 0.8 |
| G13 | 0.8 | 0.2 | 0.6 |
| G14 | 1.0 | 0.0 | 1.0 |

### K04 — Kerusakan Motherboard
| Gejala | MB | MD | CF |
|--------|----|----|----|
| G01 | 0.6 | 0.2 | 0.4 |
| G02 | 0.6 | 0.2 | 0.4 |
| G13 | 0.4 | 0.2 | 0.2 |
| G15 | 0.8 | 0.2 | 0.6 |
| G16 | 0.9 | 0.1 | 0.8 |

### K05 — Kerusakan Layar LCD
| Gejala | MB | MD | CF |
|--------|----|----|----|
| G17 | 0.9 | 0.1 | 0.8 |
| G18 | 0.8 | 0.1 | 0.7 |
| G19 | 1.0 | 0.0 | 1.0 |

### K06 — Kerusakan Sistem Pendingin
| Gejala | MB | MD | CF |
|--------|----|----|----|
| G05 | 0.5 | 0.2 | 0.3 |
| G20 | 0.9 | 0.1 | 0.8 |
| G21 | 0.9 | 0.1 | 0.8 |
| G22 | 0.8 | 0.2 | 0.6 |

### K07 — Kerusakan Sistem Operasi
| Gejala | MB | MD | CF |
|--------|----|----|----|
| G04 | 0.6 | 0.2 | 0.4 |
| G08 | 0.5 | 0.2 | 0.3 |
| G09 | 0.4 | 0.2 | 0.2 |
| G23 | 0.9 | 0.1 | 0.8 |
| G24 | 0.8 | 0.2 | 0.6 |

**Total:** 7 kerusakan, 24 gejala, 32 aturan.

### Matriks Ringkas (CF pakar)

| Gejala | K01 | K02 | K03 | K04 | K05 | K06 | K07 |
|--------|-----|-----|-----|-----|-----|-----|-----|
| G01 | | | 0.6 | 0.4 | | | |
| G02 | 0.7 | | | 0.4 | | | |
| G03 | 0.8 | | | | | | |
| G04 | 0.6 | 0.3 | | | | | 0.4 |
| G05 | 0.4 | | | | | 0.3 | |
| G06 | 0.9 | | | | | | |
| G07 | | 0.8 | | | | | |
| G08 | | 0.4 | | | | | 0.3 |
| G09 | | 0.8 | | | | | 0.2 |
| G10 | | 0.7 | | | | | |
| G11 | | | 0.7 | | | | |
| G12 | | | 0.8 | | | | |
| G13 | | | 0.6 | 0.2 | | | |
| G14 | | | 1.0 | | | | |
| G15 | | | | 0.6 | | | |
| G16 | | | | 0.8 | | | |
| G17 | | | | | 0.8 | | |
| G18 | | | | | 0.7 | | |
| G19 | | | | | 1.0 | | |
| G20 | | | | | | 0.8 | |
| G21 | | | | | | 0.8 | |
| G22 | | | | | | 0.6 | |
| G23 | | | | | | | 0.8 |
| G24 | | | | | | | 0.6 |

---

## 4. Mekanisme Perhitungan

Pengguna cukup **memilih (mencentang) gejala** yang dialami. Tidak ada input tingkat keyakinan pengguna.

1. **CF per aturan:** `CF(H,E) = MB − MD` (CF pakar) untuk setiap gejala terpilih yang berhubungan dengan hipotesis.
2. **Kombinasi** (dilakukan bertahap untuk setiap hipotesis, berurutan sesuai kode gejala):
   - Keduanya ≥ 0: `CF1 + CF2 × (1 − CF1)`
   - Keduanya < 0: `CF1 + CF2 × (1 + CF1)`
   - Beda tanda: `(CF1 + CF2) / (1 − min(|CF1|, |CF2|))`
3. **Persentase:** `CF_akhir × 100%`
4. Hasil diurutkan dari CF tertinggi. Kerusakan dengan CF tertinggi menjadi diagnosis utama; kerusakan lain dengan CF > 0 ditampilkan sebagai kemungkinan lain.

### Contoh Perhitungan

Pengguna memilih gejala: **G04** (sering BSOD), **G05** (sering restart sendiri), **G20** (laptop terasa sangat panas).

**K01 (RAM):** G04 = 0.6, G05 = 0.4
- 0.6 + 0.4 × (1 − 0.6) = **0.76** → **76.00%**

**K02 (Hard Disk / SSD):** G04 = 0.3 → **30.00%**

**K06 (Sistem Pendingin):** G05 = 0.3, G20 = 0.8
- 0.3 + 0.8 × (1 − 0.3) = **0.86** → **86.00%**

**K07 (Sistem Operasi):** G04 = 0.4 → **40.00%**

**Kesimpulan:** Kerusakan Sistem Pendingin (86.00%), dengan kemungkinan lain Kerusakan RAM (76.00%), Kerusakan Sistem Operasi (40.00%), dan Kerusakan Hard Disk / SSD (30.00%).

---

## 5. Interpretasi Tingkat Keyakinan

| Rentang CF | Interpretasi |
|------------|--------------|
| 0.80 – 1.00 | Sangat yakin |
| 0.60 – 0.79 | Yakin |
| 0.40 – 0.59 | Cukup yakin |
| 0.20 – 0.39 | Kurang yakin |
| 0.00 – 0.19 | Tidak yakin |

---

## 6. Solusi / Saran Penanganan Awal

### K01 — Kerusakan RAM
1. Matikan laptop, lepas charger dan baterai (jika bisa dilepas).
2. Bongkar penutup slot RAM, lepas modul RAM, lalu bersihkan pin kuningan dengan penghapus karet.
3. Pasang kembali RAM dengan benar, atau coba pindah ke slot lain.
4. Uji RAM menggunakan *Windows Memory Diagnostic* atau *MemTest86*.
5. Jika masih bermasalah, ganti modul RAM dengan spesifikasi yang sesuai.

### K02 — Kerusakan Hard Disk / SSD
1. Segera **backup data penting** sebelum kerusakan bertambah parah.
2. Periksa kesehatan penyimpanan dengan *CrystalDiskInfo* (status S.M.A.R.T.).
3. Jalankan `chkdsk /f /r` (Windows) untuk memperbaiki bad sector ringan.
4. Pastikan kabel/konektor penyimpanan terpasang dengan baik.
5. Jika status "Caution/Bad", ganti dengan HDD/SSD baru (disarankan SSD).

### K03 — Kerusakan Baterai & Adaptor
1. Coba gunakan adaptor/charger lain yang kompatibel untuk memastikan sumber masalah (baterai atau adaptor).
2. Periksa kabel, konektor, dan lampu indikator adaptor; ganti adaptor jika kabel rusak atau tidak mengeluarkan daya.
3. Periksa kesehatan baterai (`powercfg /batteryreport` di Windows) dan lakukan kalibrasi baterai.
4. **Jika baterai menggembung, segera hentikan pemakaian dan lepas baterai** — berisiko terbakar.
5. Ganti baterai dengan yang original/kompatibel bila kapasitasnya sudah jauh menurun.

### K04 — Kerusakan Motherboard
1. Pastikan adaptor dan baterai berfungsi (lihat K03) untuk menyingkirkan kemungkinan lain.
2. Lakukan *power drain*: lepas charger & baterai, tekan tombol power ±30 detik.
3. Jika laptop terkena cairan, **jangan dinyalakan**; segera bawa ke teknisi.
4. Kerusakan motherboard umumnya memerlukan perbaikan tingkat komponen — bawa ke teknisi profesional.

### K05 — Kerusakan Layar LCD
1. Sambungkan laptop ke monitor eksternal untuk memastikan masalah ada di layar, bukan VGA/motherboard.
2. Perbarui driver grafis dan cek pengaturan *refresh rate*.
3. Jika gambar berubah saat engsel digerakkan, kemungkinan kabel fleksibel bermasalah.
4. Layar retak, bergaris permanen, atau bocor tinta perlu penggantian panel LCD di teknisi.

### K06 — Kerusakan Sistem Pendingin
1. Bersihkan ventilasi dan kipas dari debu (gunakan *blower*/kuas).
2. Ganti *thermal paste* prosesor/GPU secara berkala (±1–2 tahun).
3. Gunakan laptop di permukaan datar dan keras; pertimbangkan *cooling pad*.
4. Pantau suhu dengan *HWMonitor* atau aplikasi sejenis.
5. Jika kipas tidak berputar atau berbunyi kasar, ganti kipas.

### K07 — Kerusakan Sistem Operasi
1. Masuk ke *Safe Mode* dan hapus aplikasi/driver yang baru terpasang.
2. Jalankan `sfc /scannow` dan `DISM /Online /Cleanup-Image /RestoreHealth`.
3. Lakukan *System Restore* ke titik sebelum masalah muncul.
4. Pindai sistem dengan antivirus untuk menghapus malware.
5. Jika tetap bermasalah, backup data lalu lakukan instal ulang sistem operasi.

---

## 7. Catatan Validasi (untuk tim)

- [ ] Validasi daftar gejala dengan teknisi/pakar.
- [ ] Validasi nilai MB/MD setiap aturan.
- [ ] Sinkronkan tabel final ke dokumen laporan (.docx).
