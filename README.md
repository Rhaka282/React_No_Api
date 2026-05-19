# 🔄 UniConvert – Kalkulator Konversi Unit & Mata Uang

> Aplikasi konversi unit & mata uang real-time yang dibangun dengan **Next.js 16** & **TypeScript**. Semua data bersifat **statis (hardcoded)** — tidak memerlukan koneksi API apapun.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![License](https://img.shields.io/badge/license-MIT-green)

---

## ✨ Fitur Utama

| Fitur | Keterangan |
|---|---|
| 🌡️ **Konversi Suhu** | Celsius, Fahrenheit, Kelvin, Rankine |
| ⚖️ **Konversi Berat** | mg, gram, kg, ton, pound, stone, ounce |
| 📏 **Konversi Panjang** | mm, cm, m, km, inci, kaki, yard, mil, nautikal |
| 💱 **Konversi Mata Uang** | 15 mata uang (IDR, USD, EUR, GBP, JPY, dll.) |
| 🗺️ **Konversi Luas** | mm², cm², m², km², hektar, acre, dll. |
| 🚀 **Konversi Kecepatan** | m/s, km/h, mph, knot, fps, Mach |
| ⚡ **Real-time** | Hasil muncul langsung saat mengetik (via useEffect) |
| ⇄ **Swap Unit** | Tukar unit asal & tujuan dengan satu klik |
| ⎘ **Salin Hasil** | Copy hasil konversi ke clipboard |
| 📊 **Referensi Cepat** | Tampil 4 unit sekaligus untuk perbandingan cepat |

---

## 🛠️ Teknologi

- **Framework**: Next.js 16 (App Router)
- **Bahasa**: TypeScript
- **Styling**: CSS Modules (Vanilla CSS, tanpa Tailwind)
- **State Management**: React useState + useEffect (built-in)
- **Font**: Google Fonts – Inter & Space Grotesk
- **API**: Tidak ada — semua rumus & kurs hardcoded

---

## 🚀 Cara Menjalankan Lokal

```bash
# 1. Clone repository
git clone https://github.com/<username>/unit-converter.git
cd unit-converter

# 2. Install dependencies
npm install

# 3. Jalankan dev server
npm run dev

# 4. Buka browser di http://localhost:3000
```

---

## 📁 Struktur Proyek

```
unit-converter/
├── src/
│   ├── app/
│   │   ├── globals.css        # Design tokens & CSS variables
│   │   ├── layout.tsx         # Root layout + SEO metadata
│   │   └── page.tsx           # Entry point halaman utama
│   ├── components/
│   │   ├── ConverterCard.tsx  # Komponen utama konverter
│   │   └── ConverterCard.module.css
│   └── lib/
│       └── conversions.ts     # Semua rumus & data konversi (hardcoded)
└── package.json
```

---

## 💡 Konsep Pembelajaran

- **useState** – Manajemen state untuk input, unit aktif, dan hasil
- **useEffect** – Trigger kalkulasi ulang setiap kali state berubah (real-time)
- **Form Input Handling** – Input angka, dropdown select, dan validasi
- **TypeScript** – Interface, type alias, dan function typing
- **CSS Modules** – Scoped styling tanpa library
- **Next.js App Router** – Struktur modern dengan layout.tsx & page.tsx

---

## 💱 Kurs Mata Uang (Hardcoded, Mei 2025)

Semua kurs relatif terhadap **USD**:

| Mata Uang | Kode | Per 1 USD |
|---|---|---|
| Rupiah Indonesia | IDR | ~15,924 |
| Euro | EUR | ~0.922 |
| Pound Sterling | GBP | ~0.787 |
| Yen Jepang | JPY | ~156 |
| Dolar Singapura | SGD | ~1.36 |
| Ringgit Malaysia | MYR | ~4.67 |

---

## 📝 Lisensi

MIT © 2025
