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
- 7 jenis kerusakan: RAM, HDD/SSD, Baterai, Motherboard, Layar LCD, Sistem Pendingin, Sistem Operasi.
- Konsultasi/diagnosis dengan input tingkat keyakinan pengguna.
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
| Bahasa | TypeScript |
| Routing | Vue Router |
| State | Pinia |
| Styling | Tailwind CSS |
| Testing | Vitest (unit test mesin CF) |
| Lint/format | ESLint + Prettier |
| Deploy | Static hosting (GitHub Pages / Netlify / Vercel) |

Arsitektur **full client-side**: basis pengetahuan disimpan sebagai data statis TypeScript, perhitungan CF dijalankan di browser.

## 4. Arsitektur

```mermaid
flowchart LR
  U[Pengguna] --> UI[Vue Views & Components]
  UI --> S[Pinia Store: diagnosis]
  S --> E[Inference Engine: certaintyFactor.ts]
  E --> KB[(Knowledge Base: knowledgeBase.ts)]
  S --> LS[(localStorage: riwayat)]
  E --> S --> UI
```

Komponen sistem pakar:
- **Basis pengetahuan** → `src/data/knowledgeBase.ts`
- **Mesin inferensi** → `src/engine/certaintyFactor.ts` (fungsi murni, tanpa ketergantungan Vue)
- **Antarmuka pengguna** → `src/views/*`, `src/components/*`

## 5. Struktur Folder (rencana)

```
sistem-pakar/
├── docs/
│   ├── PROJECT.md
│   └── KNOWLEDGE_BASE.md
├── public/
├── src/
│   ├── assets/
│   ├── components/        # SymptomCard, CertaintySelector, ResultCard, CalculationTable, ...
│   ├── data/
│   │   └── knowledgeBase.ts   # damages, symptoms, rules, certaintyOptions
│   ├── engine/
│   │   ├── certaintyFactor.ts
│   │   └── certaintyFactor.spec.ts
│   ├── router/
│   │   └── index.ts
│   ├── stores/
│   │   ├── diagnosis.ts
│   │   └── history.ts
│   ├── types/
│   │   └── index.ts
│   ├── views/
│   │   ├── HomeView.vue
│   │   ├── DiagnosisView.vue
│   │   ├── ResultView.vue
│   │   ├── KnowledgeBaseView.vue
│   │   ├── HistoryView.vue
│   │   └── AboutView.vue
│   ├── App.vue
│   └── main.ts
├── index.html
├── package.json
└── README.md
```

## 6. Model Data (TypeScript)

```ts
export interface Damage {
  code: string;          // "K01"
  name: string;          // "Kerusakan RAM"
  category: 'hardware' | 'software';
  description: string;
  solutions: string[];
}

export interface Symptom {
  code: string;          // "G01"
  description: string;
}

export interface Rule {
  damageCode: string;    // "K01"
  symptomCode: string;   // "G02"
  mb: number;            // 0..1
  md: number;            // 0..1
  // expert CF = mb - md (computed)
}

export interface CertaintyOption {
  label: string;         // "Pasti"
  value: number;         // 1.0
}

export interface UserAnswer {
  symptomCode: string;
  userCf: number;
}

export interface CalculationStep {
  symptomCode: string;
  expertCf: number;
  userCf: number;
  ruleCf: number;        // expertCf * userCf
  combinedCf: number;    // running combined value
}

export interface DiagnosisResult {
  damage: Damage;
  cf: number;            // final CF
  percentage: number;    // cf * 100
  interpretation: string;
  steps: CalculationStep[];
}

export interface HistoryEntry {
  id: string;
  createdAt: string;     // ISO date
  answers: UserAnswer[];
  results: DiagnosisResult[];
}
```

## 7. Spesifikasi Mesin Inferensi

```ts
expertCf(rule)            = rule.mb - rule.md
ruleCf(rule, userCf)      = expertCf(rule) * userCf
combine(cf1, cf2):
  if cf1 >= 0 && cf2 >= 0 -> cf1 + cf2 * (1 - cf1)
  if cf1 < 0  && cf2 < 0  -> cf1 + cf2 * (1 + cf1)
  else                    -> (cf1 + cf2) / (1 - min(|cf1|, |cf2|))
diagnose(answers):
  - abaikan jawaban dengan userCf = 0
  - untuk setiap damage: kumpulkan rule yang gejalanya dijawab,
    kombinasikan bertahap sesuai urutan kode gejala, simpan langkahnya
  - buang damage dengan CF <= 0, urutkan menurun
```

Wajib ada unit test, minimal: kombinasi positif, negatif, beda tanda, dan contoh perhitungan pada `KNOWLEDGE_BASE.md` §5 (K06 = 0.94516).

## 8. Fitur & Halaman

| Halaman | Route | Fungsi |
|---------|-------|--------|
| Beranda | `/` | Penjelasan singkat sistem dan tombol mulai diagnosis |
| Diagnosis | `/diagnosis` | Daftar gejala (dikelompokkan per komponen) dengan pilihan tingkat keyakinan |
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
3. [ ] Scaffold project Vue 3 + Vite + TS + Tailwind + Pinia + Router + Vitest
4. [ ] Implementasi `knowledgeBase.ts` dan types
5. [ ] Implementasi mesin CF + unit test
6. [ ] Halaman Diagnosis & Hasil
7. [ ] Halaman Basis Pengetahuan, Riwayat, Tentang
8. [ ] Polishing UI, responsive, aksesibilitas
9. [ ] Deploy ke static hosting & hubungkan ke GitHub
10. [ ] Sinkronisasi hasil ke dokumen laporan
