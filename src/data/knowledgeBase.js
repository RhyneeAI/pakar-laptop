/**
 * Knowledge base for the laptop damage diagnosis expert system.
 *
 * Source of truth: docs/KNOWLEDGE_BASE.md
 * Always update the document first, then sync the data here.
 */

/**
 * @typedef {Object} Damage
 * @property {string} code - Damage code, e.g. "K01".
 * @property {string} name - Display name (Indonesian).
 * @property {'hardware' | 'software'} category
 * @property {string} description
 * @property {string[]} solutions - Initial handling suggestions.
 */

/**
 * @typedef {Object} Symptom
 * @property {string} code - Symptom code, e.g. "G01".
 * @property {string} description - Display text (Indonesian).
 */

/**
 * @typedef {Object} Rule
 * @property {string} damageCode
 * @property {string} symptomCode
 * @property {number} mb - Measure of Belief (0..1).
 * @property {number} md - Measure of Disbelief (0..1).
 */

/** @type {Damage[]} */
export const damages = [
  {
    code: 'K01',
    name: 'Kerusakan RAM',
    category: 'hardware',
    description: 'Modul memori rusak, kotor, atau tidak terpasang dengan baik.',
    solutions: [
      'Matikan laptop, lepas charger dan baterai (jika bisa dilepas).',
      'Bongkar penutup slot RAM, lepas modul RAM, lalu bersihkan pin kuningan dengan penghapus karet.',
      'Pasang kembali RAM dengan benar, atau coba pindah ke slot lain.',
      'Uji RAM menggunakan Windows Memory Diagnostic atau MemTest86.',
      'Jika masih bermasalah, ganti modul RAM dengan spesifikasi yang sesuai.',
    ],
  },
  {
    code: 'K02',
    name: 'Kerusakan Hard Disk / SSD',
    category: 'hardware',
    description: 'Media penyimpanan mengalami bad sector, aus, atau gagal terbaca.',
    solutions: [
      'Segera backup data penting sebelum kerusakan bertambah parah.',
      'Periksa kesehatan penyimpanan dengan CrystalDiskInfo (status S.M.A.R.T.).',
      'Jalankan "chkdsk /f /r" (Windows) untuk memperbaiki bad sector ringan.',
      'Pastikan kabel/konektor penyimpanan terpasang dengan baik.',
      'Jika status "Caution/Bad", ganti dengan HDD/SSD baru (disarankan SSD).',
    ],
  },
  {
    code: 'K03',
    name: 'Kerusakan Baterai & Adaptor',
    category: 'hardware',
    description:
      'Baterai menurun kapasitasnya/rusak/menggembung, atau adaptor (charger) tidak menyalurkan daya.',
    solutions: [
      'Coba gunakan adaptor/charger lain yang kompatibel untuk memastikan sumber masalah (baterai atau adaptor).',
      'Periksa kabel, konektor, dan lampu indikator adaptor; ganti adaptor jika kabel rusak atau tidak mengeluarkan daya.',
      'Periksa kesehatan baterai ("powercfg /batteryreport" di Windows) dan lakukan kalibrasi baterai.',
      'Jika baterai menggembung, segera hentikan pemakaian dan lepas baterai karena berisiko terbakar.',
      'Ganti baterai dengan yang original/kompatibel bila kapasitasnya sudah jauh menurun.',
    ],
  },
  {
    code: 'K04',
    name: 'Kerusakan Motherboard',
    category: 'hardware',
    description: 'Komponen papan utama (IC, jalur, chip power/charging) mengalami kerusakan.',
    solutions: [
      'Pastikan adaptor dan baterai berfungsi untuk menyingkirkan kemungkinan lain.',
      'Lakukan power drain: lepas charger dan baterai, lalu tekan tombol power selama ±30 detik.',
      'Jika laptop terkena cairan, jangan dinyalakan; segera bawa ke teknisi.',
      'Kerusakan motherboard umumnya memerlukan perbaikan tingkat komponen, bawa ke teknisi profesional.',
    ],
  },
  {
    code: 'K05',
    name: 'Kerusakan Layar LCD',
    category: 'hardware',
    description: 'Panel LCD, backlight, atau kabel fleksibel layar bermasalah.',
    solutions: [
      'Sambungkan laptop ke monitor eksternal untuk memastikan masalah ada di layar, bukan VGA/motherboard.',
      'Perbarui driver grafis dan cek pengaturan refresh rate.',
      'Jika gambar berubah saat engsel digerakkan, kemungkinan kabel fleksibel bermasalah.',
      'Layar retak, bergaris permanen, atau bocor tinta perlu penggantian panel LCD di teknisi.',
    ],
  },
  {
    code: 'K06',
    name: 'Kerusakan Sistem Pendingin',
    category: 'hardware',
    description: 'Kipas, heatsink, atau thermal paste tidak bekerja optimal.',
    solutions: [
      'Bersihkan ventilasi dan kipas dari debu (gunakan blower/kuas).',
      'Ganti thermal paste prosesor/GPU secara berkala (±1–2 tahun).',
      'Gunakan laptop di permukaan datar dan keras; pertimbangkan cooling pad.',
      'Pantau suhu dengan HWMonitor atau aplikasi sejenis.',
      'Jika kipas tidak berputar atau berbunyi kasar, ganti kipas.',
    ],
  },
  {
    code: 'K07',
    name: 'Kerusakan Sistem Operasi',
    category: 'software',
    description: 'Sistem operasi korup, gagal boot, konflik driver, atau terinfeksi malware.',
    solutions: [
      'Masuk ke Safe Mode dan hapus aplikasi/driver yang baru terpasang.',
      'Jalankan "sfc /scannow" dan "DISM /Online /Cleanup-Image /RestoreHealth".',
      'Lakukan System Restore ke titik sebelum masalah muncul.',
      'Pindai sistem dengan antivirus untuk menghapus malware.',
      'Jika tetap bermasalah, backup data lalu lakukan instal ulang sistem operasi.',
    ],
  },
]

/** @type {Symptom[]} */
export const symptoms = [
  { code: 'G01', description: 'Laptop tidak menyala sama sekali saat tombol power ditekan' },
  {
    code: 'G02',
    description:
      'Laptop menyala (lampu indikator/kipas hidup) tetapi layar tidak menampilkan apa pun',
  },
  { code: 'G03', description: 'Terdengar bunyi beep berulang saat laptop dinyalakan' },
  { code: 'G04', description: 'Sering muncul Blue Screen of Death (BSOD)' },
  { code: 'G05', description: 'Laptop sering restart sendiri secara tiba-tiba' },
  { code: 'G06', description: 'Kapasitas RAM yang terbaca lebih kecil dari seharusnya' },
  { code: 'G07', description: 'Terdengar bunyi klik/berdetak dari dalam laptop' },
  { code: 'G08', description: 'Proses booting sangat lama' },
  {
    code: 'G09',
    description: 'Muncul pesan "No bootable device" / "Operating system not found"',
  },
  { code: 'G10', description: 'File sering hilang, rusak, atau tidak bisa dibuka' },
  { code: 'G11', description: 'Baterai cepat habis atau persentasenya turun drastis' },
  { code: 'G12', description: 'Laptop hanya bisa menyala jika charger terpasang' },
  {
    code: 'G13',
    description:
      'Baterai tidak mengisi daya / lampu indikator charging tidak menyala saat charger terpasang',
  },
  { code: 'G14', description: 'Baterai menggembung (casing bawah atau touchpad terangkat)' },
  { code: 'G15', description: 'Port USB, audio, atau perangkat bawaan lain tidak berfungsi' },
  { code: 'G16', description: 'Laptop pernah terkena cairan atau tercium bau hangus' },
  { code: 'G17', description: 'Muncul garis vertikal/horizontal pada layar' },
  { code: 'G18', description: 'Layar sangat gelap, tetapi gambar samar terlihat saat disenter' },
  { code: 'G19', description: 'Layar retak, terdapat bercak "bocor tinta", atau dead pixel' },
  { code: 'G20', description: 'Laptop terasa sangat panas' },
  { code: 'G21', description: 'Kipas berbunyi kasar/berisik atau tidak berputar sama sekali' },
  { code: 'G22', description: 'Laptop mati sendiri saat menjalankan aplikasi berat' },
  { code: 'G23', description: 'Laptop terjebak boot loop / gagal masuk ke desktop' },
  {
    code: 'G24',
    description: 'Sering muncul pesan error sistem, aplikasi crash, atau program asing/pop-up',
  },
]

/** @type {Rule[]} */
export const rules = [
  // K01 - RAM
  { damageCode: 'K01', symptomCode: 'G02', mb: 0.8, md: 0.1 },
  { damageCode: 'K01', symptomCode: 'G03', mb: 0.9, md: 0.1 },
  { damageCode: 'K01', symptomCode: 'G04', mb: 0.7, md: 0.1 },
  { damageCode: 'K01', symptomCode: 'G05', mb: 0.6, md: 0.2 },
  { damageCode: 'K01', symptomCode: 'G06', mb: 0.9, md: 0.0 },
  // K02 - Hard Disk / SSD
  { damageCode: 'K02', symptomCode: 'G04', mb: 0.5, md: 0.2 },
  { damageCode: 'K02', symptomCode: 'G07', mb: 0.9, md: 0.1 },
  { damageCode: 'K02', symptomCode: 'G08', mb: 0.6, md: 0.2 },
  { damageCode: 'K02', symptomCode: 'G09', mb: 0.9, md: 0.1 },
  { damageCode: 'K02', symptomCode: 'G10', mb: 0.8, md: 0.1 },
  // K03 - Battery & Adapter
  { damageCode: 'K03', symptomCode: 'G01', mb: 0.7, md: 0.1 },
  { damageCode: 'K03', symptomCode: 'G11', mb: 0.8, md: 0.1 },
  { damageCode: 'K03', symptomCode: 'G12', mb: 0.9, md: 0.1 },
  { damageCode: 'K03', symptomCode: 'G13', mb: 0.8, md: 0.2 },
  { damageCode: 'K03', symptomCode: 'G14', mb: 1.0, md: 0.0 },
  // K04 - Motherboard
  { damageCode: 'K04', symptomCode: 'G01', mb: 0.6, md: 0.2 },
  { damageCode: 'K04', symptomCode: 'G02', mb: 0.6, md: 0.2 },
  { damageCode: 'K04', symptomCode: 'G13', mb: 0.4, md: 0.2 },
  { damageCode: 'K04', symptomCode: 'G15', mb: 0.8, md: 0.2 },
  { damageCode: 'K04', symptomCode: 'G16', mb: 0.9, md: 0.1 },
  // K05 - LCD Screen
  { damageCode: 'K05', symptomCode: 'G17', mb: 0.9, md: 0.1 },
  { damageCode: 'K05', symptomCode: 'G18', mb: 0.8, md: 0.1 },
  { damageCode: 'K05', symptomCode: 'G19', mb: 1.0, md: 0.0 },
  // K06 - Cooling System
  { damageCode: 'K06', symptomCode: 'G05', mb: 0.5, md: 0.2 },
  { damageCode: 'K06', symptomCode: 'G20', mb: 0.9, md: 0.1 },
  { damageCode: 'K06', symptomCode: 'G21', mb: 0.9, md: 0.1 },
  { damageCode: 'K06', symptomCode: 'G22', mb: 0.8, md: 0.2 },
  // K07 - Operating System
  { damageCode: 'K07', symptomCode: 'G04', mb: 0.6, md: 0.2 },
  { damageCode: 'K07', symptomCode: 'G08', mb: 0.5, md: 0.2 },
  { damageCode: 'K07', symptomCode: 'G09', mb: 0.4, md: 0.2 },
  { damageCode: 'K07', symptomCode: 'G23', mb: 0.9, md: 0.1 },
  { damageCode: 'K07', symptomCode: 'G24', mb: 0.8, md: 0.2 },
]

/** Confidence interpretation thresholds, ordered from highest to lowest. */
export const interpretations = [
  { min: 0.8, label: 'Sangat yakin' },
  { min: 0.6, label: 'Yakin' },
  { min: 0.4, label: 'Cukup yakin' },
  { min: 0.2, label: 'Kurang yakin' },
  { min: 0, label: 'Tidak yakin' },
]
