# Draf Basis Pengetahuan — Sistem Pakar Diagnosis Kerusakan Laptop (Certainty Factor)

> **Status:** DRAF v0.1 — nilai MB/MD masih berupa estimasi awal berdasarkan referensi umum dan **wajib divalidasi oleh pakar/teknisi** sebelum dipakai sebagai data final.

Dokumen ini adalah sumber kebenaran (*single source of truth*) untuk data yang nanti diimplementasikan ke `src/data/knowledgeBase.ts`. Setiap perubahan data sebaiknya diubah di sini dulu, lalu disinkronkan ke kode.

---

## 1. Data Kerusakan (Hipotesis)

| Kode | Nama Kerusakan | Kategori | Deskripsi Singkat |
|------|----------------|----------|-------------------|
| K01 | Kerusakan RAM | Hardware | Modul memori rusak, kotor, atau tidak terpasang dengan baik. |
| K02 | Kerusakan Hard Disk / SSD | Hardware | Media penyimpanan mengalami bad sector, aus, atau gagal terbaca. |
| K03 | Kerusakan Baterai | Hardware | Sel baterai menurun kapasitasnya, rusak, atau menggembung. |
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
| G06 | Laptop sering *hang* / *freeze* |
| G07 | Kapasitas RAM yang terbaca lebih kecil dari seharusnya |
| G08 | Terdengar bunyi klik/berdetak dari dalam laptop |
| G09 | Proses *booting* sangat lama |
| G10 | Muncul pesan *"No bootable device"* / *"Operating system not found"* |
| G11 | File sering hilang, rusak, atau tidak bisa dibuka |
| G12 | Proses membaca, menyimpan, atau menyalin data sangat lambat |
| G13 | Baterai cepat habis |
| G14 | Laptop hanya bisa menyala jika charger terpasang |
| G15 | Baterai tidak mengisi daya / persentase tidak bertambah saat di-charge |
| G16 | Baterai menggembung (casing bawah atau touchpad terangkat) |
| G17 | Persentase baterai turun/melompat secara drastis |
| G18 | Laptop mati mendadak padahal baterai masih terisi |
| G19 | Port USB, audio, atau perangkat bawaan lain tidak berfungsi |
| G20 | Laptop pernah terkena cairan atau tercium bau hangus |
| G21 | Muncul garis vertikal/horizontal pada layar |
| G22 | Layar berkedip (*flicker*) |
| G23 | Terdapat *dead pixel*, bintik, atau belang pada layar |
| G24 | Layar sangat gelap, tetapi gambar samar terlihat saat disenter |
| G25 | Layar retak atau terdapat bercak "bocor tinta" |
| G26 | Laptop terasa sangat panas |
| G27 | Kipas berbunyi kasar atau berisik |
| G28 | Kipas tidak berputar / tidak ada hembusan udara dari ventilasi |
| G29 | Laptop mati sendiri saat menjalankan aplikasi berat |
| G30 | Performa menurun drastis ketika laptop panas |
| G31 | Laptop terjebak *boot loop* / gagal masuk ke desktop |
| G32 | Sering muncul pesan error sistem atau aplikasi sering *crash* |
| G33 | Laptop lambat saat startup dan membuka aplikasi meskipun suhu normal |
| G34 | Driver perangkat hilang atau tidak terdeteksi setelah update |
| G35 | Muncul iklan/*pop-up* atau program asing yang tidak dikenal |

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
| G06 | 0.6 | 0.2 | 0.4 |
| G07 | 0.9 | 0.0 | 0.9 |

### K02 — Kerusakan Hard Disk / SSD
| Gejala | MB | MD | CF |
|--------|----|----|----|
| G04 | 0.5 | 0.2 | 0.3 |
| G06 | 0.5 | 0.2 | 0.3 |
| G08 | 0.9 | 0.1 | 0.8 |
| G09 | 0.6 | 0.2 | 0.4 |
| G10 | 0.9 | 0.1 | 0.8 |
| G11 | 0.8 | 0.1 | 0.7 |
| G12 | 0.8 | 0.2 | 0.6 |

### K03 — Kerusakan Baterai
| Gejala | MB | MD | CF |
|--------|----|----|----|
| G01 | 0.4 | 0.2 | 0.2 |
| G13 | 0.8 | 0.1 | 0.7 |
| G14 | 0.9 | 0.1 | 0.8 |
| G15 | 0.8 | 0.2 | 0.6 |
| G16 | 1.0 | 0.0 | 1.0 |
| G17 | 0.8 | 0.1 | 0.7 |
| G18 | 0.7 | 0.2 | 0.5 |

### K04 — Kerusakan Motherboard
| Gejala | MB | MD | CF |
|--------|----|----|----|
| G01 | 0.8 | 0.2 | 0.6 |
| G02 | 0.6 | 0.2 | 0.4 |
| G05 | 0.5 | 0.2 | 0.3 |
| G15 | 0.4 | 0.2 | 0.2 |
| G18 | 0.4 | 0.2 | 0.2 |
| G19 | 0.8 | 0.2 | 0.6 |
| G20 | 0.9 | 0.1 | 0.8 |

### K05 — Kerusakan Layar LCD
| Gejala | MB | MD | CF |
|--------|----|----|----|
| G02 | 0.4 | 0.2 | 0.2 |
| G21 | 0.9 | 0.1 | 0.8 |
| G22 | 0.8 | 0.2 | 0.6 |
| G23 | 0.9 | 0.1 | 0.8 |
| G24 | 0.8 | 0.1 | 0.7 |
| G25 | 1.0 | 0.0 | 1.0 |

### K06 — Kerusakan Sistem Pendingin
| Gejala | MB | MD | CF |
|--------|----|----|----|
| G05 | 0.5 | 0.2 | 0.3 |
| G26 | 0.9 | 0.1 | 0.8 |
| G27 | 0.8 | 0.1 | 0.7 |
| G28 | 0.9 | 0.1 | 0.8 |
| G29 | 0.8 | 0.2 | 0.6 |
| G30 | 0.8 | 0.2 | 0.6 |

### K07 — Kerusakan Sistem Operasi
| Gejala | MB | MD | CF |
|--------|----|----|----|
| G04 | 0.6 | 0.2 | 0.4 |
| G09 | 0.5 | 0.2 | 0.3 |
| G10 | 0.4 | 0.2 | 0.2 |
| G31 | 0.9 | 0.1 | 0.8 |
| G32 | 0.8 | 0.2 | 0.6 |
| G33 | 0.6 | 0.2 | 0.4 |
| G34 | 0.7 | 0.2 | 0.5 |
| G35 | 0.8 | 0.2 | 0.6 |

**Total:** 7 kerusakan, 35 gejala, 47 aturan.

### Matriks Ringkas (CF pakar)

| Gejala | K01 | K02 | K03 | K04 | K05 | K06 | K07 |
|--------|-----|-----|-----|-----|-----|-----|-----|
| G01 | | | 0.2 | 0.6 | | | |
| G02 | 0.7 | | | 0.4 | 0.2 | | |
| G03 | 0.8 | | | | | | |
| G04 | 0.6 | 0.3 | | | | | 0.4 |
| G05 | 0.4 | | | 0.3 | | 0.3 | |
| G06 | 0.4 | 0.3 | | | | | |
| G07 | 0.9 | | | | | | |
| G08 | | 0.8 | | | | | |
| G09 | | 0.4 | | | | | 0.3 |
| G10 | | 0.8 | | | | | 0.2 |
| G11 | | 0.7 | | | | | |
| G12 | | 0.6 | | | | | |
| G13 | | | 0.7 | | | | |
| G14 | | | 0.8 | | | | |
| G15 | | | 0.6 | 0.2 | | | |
| G16 | | | 1.0 | | | | |
| G17 | | | 0.7 | | | | |
| G18 | | | 0.5 | 0.2 | | | |
| G19 | | | | 0.6 | | | |
| G20 | | | | 0.8 | | | |
| G21 | | | | | 0.8 | | |
| G22 | | | | | 0.6 | | |
| G23 | | | | | 0.8 | | |
| G24 | | | | | 0.7 | | |
| G25 | | | | | 1.0 | | |
| G26 | | | | | | 0.8 | |
| G27 | | | | | | 0.7 | |
| G28 | | | | | | 0.8 | |
| G29 | | | | | | 0.6 | |
| G30 | | | | | | 0.6 | |
| G31 | | | | | | | 0.8 |
| G32 | | | | | | | 0.6 |
| G33 | | | | | | | 0.4 |
| G34 | | | | | | | 0.5 |
| G35 | | | | | | | 0.6 |

---

## 4. Skala Keyakinan Pengguna (CF<sub>user</sub>)

Pengguna menjawab setiap gejala dengan tingkat keyakinan berikut:

| Jawaban | Nilai CF<sub>user</sub> |
|---------|-------------------------|
| Tidak | 0.0 |
| Tidak tahu | 0.2 |
| Mungkin | 0.4 |
| Kemungkinan besar | 0.6 |
| Hampir pasti | 0.8 |
| Pasti | 1.0 |

> Gejala dengan jawaban **Tidak** (0.0) tidak ikut dihitung.

---

## 5. Mekanisme Perhitungan

1. **CF per aturan:** `CF(H,E) = CF_pakar × CF_user`
2. **Kombinasi** (dilakukan bertahap untuk setiap hipotesis):
   - Keduanya ≥ 0: `CF1 + CF2 × (1 − CF1)`
   - Keduanya < 0: `CF1 + CF2 × (1 + CF1)`
   - Beda tanda: `(CF1 + CF2) / (1 − min(|CF1|, |CF2|))`
3. **Persentase:** `CF_akhir × 100%`
4. Hasil diurutkan dari CF tertinggi. Kerusakan dengan CF tertinggi menjadi diagnosis utama; kerusakan lain dengan CF > 0 ditampilkan sebagai kemungkinan lain.

### Contoh Perhitungan

Pengguna memilih:

| Gejala | Jawaban | CF<sub>user</sub> |
|--------|---------|-------------------|
| G26 — Laptop terasa sangat panas | Pasti | 1.0 |
| G27 — Kipas berbunyi kasar | Hampir pasti | 0.8 |
| G29 — Mati sendiri saat aplikasi berat | Mungkin | 0.4 |
| G05 — Sering restart sendiri | Kemungkinan besar | 0.6 |

**K06 (Sistem Pendingin):**
- G26: 0.8 × 1.0 = 0.80
- G27: 0.7 × 0.8 = 0.56
- G29: 0.6 × 0.4 = 0.24
- G05: 0.3 × 0.6 = 0.18
- Kombinasi: 0.80 + 0.56 × (1 − 0.80) = **0.912**
- 0.912 + 0.24 × (1 − 0.912) = **0.93312**
- 0.93312 + 0.18 × (1 − 0.93312) = **0.94516** → **94.52%**

**K01 (RAM):** G05: 0.4 × 0.6 = 0.24 → **24.00%**
**K04 (Motherboard):** G05: 0.3 × 0.6 = 0.18 → **18.00%**

**Kesimpulan:** Kerusakan Sistem Pendingin (94.52%).

---

## 6. Interpretasi Tingkat Keyakinan

| Rentang CF | Interpretasi |
|------------|--------------|
| 0.80 – 1.00 | Sangat yakin |
| 0.60 – 0.79 | Yakin |
| 0.40 – 0.59 | Cukup yakin |
| 0.20 – 0.39 | Kurang yakin |
| 0.00 – 0.19 | Tidak yakin |

---

## 7. Solusi / Saran Penanganan Awal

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

### K03 — Kerusakan Baterai
1. Periksa kesehatan baterai (`powercfg /batteryreport` di Windows).
2. Kalibrasi baterai: isi hingga 100%, gunakan hingga habis, lalu isi kembali penuh.
3. Kurangi kecerahan layar dan tutup aplikasi latar belakang yang boros daya.
4. **Jika baterai menggembung, segera hentikan pemakaian dan lepas baterai** — berisiko terbakar.
5. Ganti baterai dengan yang original/kompatibel.

### K04 — Kerusakan Motherboard
1. Pastikan charger/adaptor berfungsi dengan mencoba adaptor lain.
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

## 8. Catatan Validasi (untuk tim)

- [ ] Validasi daftar gejala dengan teknisi/pakar.
- [ ] Validasi nilai MB/MD setiap aturan.
- [ ] Putuskan apakah kerusakan **Adaptor/Charger** perlu ditambahkan (berkaitan dengan G01, G14, G15).
- [ ] Sinkronkan tabel final ke dokumen laporan (.docx).
