# Dokumen Proyek — Sistem Pakar Diagnosis Kerusakan Laptop (Certainty Factor)

> Dokumen acuan untuk tim dan AI agent. Baca ini sebelum mengubah kode.

## 1. Ringkasan

Aplikasi web untuk membantu pengguna mendapatkan **diagnosis awal** kerusakan laptop berdasarkan gejala yang dialami, menggunakan metode **Certainty Factor (CF)**. Hasilnya berupa daftar kemungkinan kerusakan, tingkat keyakinan (%), dan saran penanganan awal.

- **Mata kuliah:** Sistem Pakar — Teknik Informatika, Universitas Suryakancana (2026)
- **Tim:** Muhammad Hasby Ash Shiddiqie, Charlee, Ivan Destian, Luhung Lugina, Zahran
- **Referensi dokumen:** `PERANCANGAN SISTEM PAKAR UNTUK DIAGNOSIS KERUSAKAN LAPTOP MENGGUNAKAN METODE CERTAINTY FACTORY.docx`
- **Basis pengetahuan:** [`KNOWLEDGE_BASE.md`](./KNOWLEDGE_BASE.md)

## 2. Ruang Lingkup

**Termasuk:**
- 7 jenis kerusakan dan 24 gejala: RAM, HDD/SSD, Baterai & Adaptor, Motherboard, Layar LCD, Sistem Pendingin, Sistem Operasi.
- Konsultasi/diagnosis dengan memilih (mencentang) gejala yang dialami — tanpa input tingkat keyakinan pengguna.
- Perhitungan CF dan kombinasi CF beserta penjelasan langkah perhitungannya.
- Halaman daftar kerusakan & gejala (read-only).
- Riwayat diagnosis disimpan di browser (`localStorage`).

**Tidak termasuk:**
- Backend, database server, autentikasi/login.
- Halaman admin CRUD dengan penyimpanan permanen (data diubah langsung di kode).
- Pengganti pemeriksaan teknisi — sistem hanya memberi diagnosis awal.

## 3. Teknologi

| Kebutuhan | Pilihan |
|-----------|---------|
| Framework | Vue 3 (Composition API, `<script setup>`) |
| Build tool | Vite |
| Bahasa | JavaScript (ES Modules + JSDoc) |
| Routing | Vue Router |
| State | Pinia |
| Styling | Tailwind CSS |
| Testing | Vitest (unit test mesin CF) |
| Lint/format | ESLint + Prettier |
| Deploy | Static hosting (GitHub Pages / Netlify / Vercel) |

Arsitektur **full client-side**: basis pengetahuan disimpan sebagai data statis JavaScript, perhitungan CF dijalankan di browser.

## 4. Arsitektur

```mermaid
flowchart LR
  U[Pengguna] --> UI[Vue Views & Components]
  UI --> S[Pinia Store: diagnosis]
  S --> E[Inference Engine: certaintyFactor.js]
  E --> KB[(Knowledge Base: knowledgeBase.js)]
  S --> LS[(localStorage: riwayat)]
  E --> S --> UI
```

Komponen sistem pakar:
- **Basis pengetahuan** → `src/data/knowledgeBase.js`
- **Mesin inferensi** → `src/engine/certaintyFactor.js` (fungsi murni, tanpa ketergantungan Vue)
- **Antarmuka pengguna** → `src/views/*`, `src/components/*`

## 5. Struktur Folder

```
sistem-pakar/
├── docs/
│   ├── PROJECT.md
│   └── KNOWLEDGE_BASE.md
├── public/
├── src/
│   ├── __tests__/
│   │   └── App.spec.js
│   ├── assets/
│   │   └── main.css
│   ├── components/
│   │   ├── common/
│   │   │   └── PageHeader.vue
│   │   └── layout/
│   │       ├── AppFooter.vue
│   │       └── AppHeader.vue
│   ├── data/
│   │   └── knowledgeBase.js   # damages, symptoms, rules, interpretations
│   ├── engine/
│   │   ├── __tests__/
│   │   │   └── certaintyFactor.spec.js
│   │   └── certaintyFactor.js
│   ├── router/
│   │   └── index.js
│   ├── stores/
│   │   ├── diagnosis.js
│   │   └── history.js
│   ├── views/
│   │   ├── HomeView.vue
│   │   ├── DiagnosisView.vue
│   │   ├── ResultView.vue
│   │   ├── KnowledgeBaseView.vue
│   │   ├── HistoryView.vue
│   │   ├── AboutView.vue
│   │   └── NotFoundView.vue
│   ├── App.vue
│   └── main.js
├── index.html
├── package.json
├── vite.config.js
├── vitest.config.js
└── README.md
```

## 6. Model Data (JSDoc)

Struktur data didokumentasikan lewat JSDoc di `src/data/knowledgeBase.js`, `src/engine/certaintyFactor.js`, dan `src/stores/history.js`:

```js
// Damage
{
  code: 'K01',
  name: 'Kerusakan RAM',
  category: 'hardware', // 'hardware' | 'software'
  description: '...',
  solutions: ['...'],
}

// Symptom
{
  code: 'G01',
  description: '...',
}

// Rule
{
  damageCode: 'K01',
  symptomCode: 'G02',
  mb: 0.8, // 0..1
  md: 0.1, // 0..1
  // expert CF = mb - md (computed)
}

// CalculationStep
{
  symptomCode: 'G02',
  cf: 0.7,         // expert CF of the rule (mb - md)
  combinedCf: 0.7, // running combined value
}

// DiagnosisResult
{
  damage: Damage,
  cf: 0.7,
  percentage: 70,
  interpretation: 'Yakin',
  steps: CalculationStep[],
}

// HistoryEntry
{
  id: 'uuid',
  createdAt: '2026-12-09T...',
  selectedSymptomCodes: ['G02'],
  results: [{ damageCode: 'K01', cf: 0.7, percentage: 70 }],
}
```

## 7. Spesifikasi Mesin Inferensi

```ts
ruleCf(rule)              = rule.mb - rule.md
combine(cf1, cf2):
  if cf1 >= 0 && cf2 >= 0 -> cf1 + cf2 * (1 - cf1)
  if cf1 < 0  && cf2 < 0  -> cf1 + cf2 * (1 + cf1)
  else                    -> (cf1 + cf2) / (1 - min(|cf1|, |cf2|))
diagnose(selectedSymptomCodes):
  - untuk setiap damage: kumpulkan rule yang gejalanya dipilih,
    kombinasikan bertahap sesuai urutan kode gejala, simpan langkahnya
  - buang damage dengan CF <= 0, urutkan menurun
  - minimal 1 gejala harus dipilih sebelum diagnosis dijalankan
```

Wajib ada unit test, minimal: kombinasi positif, negatif, beda tanda, dan contoh perhitungan pada `KNOWLEDGE_BASE.md` §4 (K06 = 0.86, K01 = 0.76, K07 = 0.4, K02 = 0.3).

## 8. Fitur & Halaman

| Halaman | Route | Fungsi |
|---------|-------|--------|
| Beranda | `/` | Penjelasan singkat sistem dan tombol mulai diagnosis |
| Diagnosis | `/diagnosis` | Daftar gejala (dikelompokkan per komponen) berupa checkbox |
| Hasil | `/result` | Diagnosis utama, persentase, interpretasi, solusi, kemungkinan lain, tabel langkah perhitungan |
| Basis Pengetahuan | `/knowledge-base` | Tabel kerusakan, gejala, dan aturan (MB/MD/CF) |
| Riwayat | `/history` | Daftar diagnosis sebelumnya dari `localStorage`, bisa dibuka/dihapus |
| Tentang | `/about` | Info metode CF, tim, dan disclaimer |

## 9. Konvensi

- **Semua kode, nama variabel, komentar, dan commit message dalam bahasa Inggris.**
- Teks antarmuka (UI) dalam **Bahasa Indonesia**.
- Nama komponen PascalCase, composable `useXxx`, file store camelCase.
- Mesin inferensi harus berupa fungsi murni dan dapat dites tanpa Vue.
- Data basis pengetahuan hanya diubah setelah `KNOWLEDGE_BASE.md` diperbarui.
- Commit message mengikuti [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`).
- Branch utama: `main`. Fitur baru dikerjakan di branch `feat/<nama-fitur>`.

## 10. Roadmap

1. [x] Analisis dokumen & draf basis pengetahuan
2. [ ] Validasi basis pengetahuan dengan pakar/teknisi
3. [x] Scaffold project Vue 3 + Vite + JS + Tailwind + Pinia + Router + Vitest
4. [x] Implementasi `knowledgeBase.js`
5. [x] Implementasi mesin CF + unit test
6. [x] Halaman Diagnosis & Hasil
7. [x] Halaman Basis Pengetahuan, Riwayat, Tentang
8. [ ] Polishing UI, responsive, aksesibilitas
9. [ ] Deploy ke static hosting & hubungkan ke GitHub
10. [ ] Sinkronisasi hasil ke dokumen laporan
