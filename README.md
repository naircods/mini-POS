# ☕ Ruang Seduh — Specialty Coffee & Kitchen POS System  
**v2.0** — dengan PPN 10%, Catatan Pesanan, Riwayat Transaksi & Ekspor CSV

Aplikasi Point of Sales (POS) berbasis browser untuk kasir dan barista cafe. Tidak memerlukan instalasi, database, atau koneksi internet — cukup buka file HTML di browser.

---

## 📸 Tampilan Aplikasi

```
┌─────────────────────────────┬──────────────────────┐
│  ☕ RUANG SEDUH             │  Waktu Real-time      │
├──────────────────────────────┴──────────────────────┤
│ [🔍 Cari menu...]                                   │
│ [Semua] [☕ Coffee] [🧃 Non-Coffee] [🍛 Makan] ...  │
│                              │  🧾 Struk Pesanan    │
│  ┌────┐ ┌────┐ ┌────┐       │  Nama / Meja: ____   │
│  │Latte│ │F.White│ │BSS│    │  Catatan: ________   │
│  └────┘ └────┘ └────┘       │  • Latte ×2 [📝] 54rb│
│                              │  • Dimsum [📝]  25rb│
│  ┌────┐ ┌────┐               │  ─────────────────── │
│  │Dimsum│ │Fries│            │  Subtotal: Rp 79.000 │
│  └────┘ └────┘               │  Diskon: 0%          │
│                              │  TOTAL: Rp 79.000    │
│                              │  Bayar: [________]  │
│                              │  Kembalian: Rp 0     │
│                              │  [✅ Checkout] [🗑️]  │
└─────────────────────────────┴──────────────────────┘
```

---

## 🚀 Cara Menjalankan

### Tanpa Instalasi (Langsung Buka)
1. Download atau clone folder ini
2. Klik dua kali file **`index.html`**
3. Browser akan membuka aplikasi secara langsung

### Dengan Live Server (Opsional, untuk pengembangan)
```bash
# Jika menggunakan VS Code, install extension "Live Server"
# lalu klik kanan index.html → "Open with Live Server"

# Atau menggunakan Python:
python -m http.server 8080
# Buka: http://localhost:8080
```

---

## 📂 Struktur File

```
kasir-mini-cafe/
├── index.html   ← Struktur halaman utama (HTML)
├── style.css    ← Desain UI, tema gelap, grid layout (CSS)
├── app.js       ← Semua logika POS: cart, hitung, reset (JS)
└── README.md    ← Panduan ini
```

---

## 🎯 Fitur Lengkap

### 1. Katalog Menu Interaktif
| Kategori | Contoh Item |
|----------|-------------|
| ☕ Coffee | Espresso, Coffee Latte, Cappuccino, Pistachio Cream Latte |
| 🧃 Non-Coffee | Uji Matcha Latte, Red Velvet, Taro, Thai Tea |
| 🥤 Yakult | Strawberry Yakult, Mango Yakult, Lychee Yakult |
| 🫖 Manual Brew | V60, Japanese, Vietnam Drip, Tubruk |
| 🍟 Side Dish | French Fries, Mix Platter, Dimsum, Crispy Gyoza |
| 🍛 Food | Nasi Goreng, Indomie Goreng, Chicken Katsu, Cheesy Hambagu Don |

- **Filter Kategori** — klik tab untuk memfilter tampilan
- **Pencarian Real-time** — ketik nama menu di kolom search, hasil langsung muncul
- **Card + Warna** — setiap kategori punya warna garis atas yang berbeda

### 2. Panel Struk Digital
- Setiap menu yang diklik langsung masuk ke struk
- Tombol **+ / −** untuk ubah kuantitas per item
- Harga per item dihitung otomatis berdasarkan kuantitas
- Animasi slide saat item ditambahkan

### 3. Identitas & Catatan Pesanan
- Kolom **Nama / Meja** di atas struk (contoh: `Andi` atau `Meja 3`)
- Kolom **Catatan Pesanan** untuk keterangan tambahan pesanan secara keseluruhan (contoh: `Take away, es terpisah`)
- Tombol **📝** pada setiap item di struk untuk menambahkan catatan per item (contoh: `less sugar`, `extra shot`)
- Semua catatan tampil di dialog Checkout, struk cetak, riwayat Rekap Penjualan, dan file ekspor CSV

### 4. Kalkulasi Otomatis — PPN 10% Otomatis
- **Subtotal** — dijumlahkan real-time dari semua item di cart
- **Diskon (%)** — masukkan persentase, potongan dihitung otomatis
- **PPN 10%** — dihitung otomatis dari subtotal setelah diskon, ditampilkan tersendiri
- **Grand Total** — subtotal setelah diskon + PPN, siap dibayar pelanggan

### 5. Kalkulator Kembalian
- Ketik nominal uang yang diterima di kolom **Uang Diterima**
- Kembalian muncul otomatis
- Jika uang kurang, tampil **merah** dengan keterangan "kurang"
- **Tombol Denominasi** (`+5K` `+10K` `+20K` `+50K` `+100K`) — tekan untuk menambah nominal cepat
- **Tombol 🎯 Uang Pas** — isi otomatis sesuai total tagihan

### 6. Checkout & Konfirmasi
- Tombol **✅ Checkout** memunculkan dialog ringkasan transaksi
- Tersedia tombol **🖨️ Cetak Struk** untuk mencetak via printer thermal / PDF
- Tombol **➕ Pesanan Baru** menutup dialog dan mereset struk

### 7. Reset
- Tombol **🗑️ Reset** membersihkan semua item, nama, nominal, dan kembalian
- Minta konfirmasi sebelum reset untuk menghindari kesalahan

### 8. Toast Notifikasi
- Pesan singkat muncul di bawah layar saat item ditambahkan atau aksi berhasil

### 9. 📊 Rekap Penjualan Harian (Baru v2)
- Tombol **📊 Rekap Penjualan** di header membuka panel ringkasan
- Menampilkan **Total Transaksi**, **Total Omzet**, dan **Total PPN** hari ini
- Daftar **5 Produk Terlaris** beserta jumlah terjual dan revenue-nya
- **Riwayat Transaksi** lengkap dengan ID, waktu, nama/meja, dan total

### 10. 📥 Ekspor CSV ke Excel (Baru v2)
- Di dalam panel Rekap, klik **📥 Ekspor ke CSV (Excel)**
- File `.csv` langsung diunduh ke komputer
- File berisi dua bagian: **ringkasan per transaksi** + **detail per item**
- BOM UTF-8 disematkan agar tanda baca Rupiah terbaca benar di Microsoft Excel

---

## 🖨️ Mencetak Struk

Aplikasi mendukung cetak struk via dialog Checkout → **🖨️ Cetak Struk**.

Format cetak dioptimalkan:
- Font monospace seperti struk thermal
- Semua elemen UI disembunyikan saat print
- Hanya konten struk yang dicetak
- Cocok untuk **printer thermal 58mm / 80mm** atau **save as PDF**

> **Tip:** Di dialog print browser, pilih *"Save as PDF"* untuk menyimpan salinan digital.

---

## 🛠️ Kustomisasi Menu

Buka file **`app.js`** dan edit array `MENU` di bagian atas:

```js
const MENU = [
  // Format: { id, name, price, category }
  { id: 'C01', name: 'Espresso', price: 20000, category: 'coffee' },
  { id: 'N01', name: 'Matcha Latte', price: 30000, category: 'non-coffee' },
  { id: 'F01', name: 'Nasi Goreng', price: 32000, category: 'food' },
  { id: 'S01', name: 'Dimsum Mix', price: 25000, category: 'side-dish' },
  // Tambah item baru di sini...
];
```

**Kategori yang tersedia:**
- `coffee` — Minuman kopi
- `non-coffee` — Minuman non-kopi
- `yakult` — Minuman Yakult
- `manual` — Manual brew
- `side-dish` — Side dish / camilan
- `food` — Makanan berat

---

## 🎨 Kustomisasi Tampilan

Buka **`style.css`** dan ubah nilai variabel di bagian `:root`:

```css
:root {
  /* Warna tema utama */
  --accent: #7c6af7;        /* Ungu utama */
  --success: #56b87e;       /* Hijau (total/kembalian) */
  --danger: #e06c75;        /* Merah (reset/kurang) */

  /* Warna per kategori */
  --coffee: #c07d44;        /* Coklat kopi */
  --noncoffee: #3aab8e;     /* Hijau teal */
  --food: #e06c75;          /* Merah */
  --snack: #e5c07b;         /* Kuning */
}
```

---

## 📱 Responsif

| Layar | Tampilan |
|-------|----------|
| Desktop ≥ 769px | Split 2 kolom (Katalog \| Struk) |
| Tablet / Mobile ≤ 768px | Susun vertikal (Katalog di atas, Struk di bawah) |
| Mobile ≤ 480px | Grid menu 2 kolom, tombol tumpuk |

---

## ⚙️ Teknologi

| Komponen | Teknologi |
|----------|-----------|
| Struktur | HTML5 (Semantic, WAI-ARIA) |
| Tampilan | CSS3 (Grid, Custom Properties, `@media`, `@keyframes`) |
| Logika | Vanilla JavaScript ES6+ (`const`/`let`, arrow fn, template literals) |
| Dialog | Native `<dialog>` API (tanpa library) |
| Penyimpanan | `localStorage` — data bertahan walau halaman di-refresh |
| Ekspor | `Blob` + `URL.createObjectURL` → file `.csv` |
| Print | CSS `@media print` |
| Font | System UI Stack (`Segoe UI`, `system-ui`) |
| Database | Tidak ada server — semua data di browser |

---

## ❓ FAQ

**Q: Apakah data transaksi tersimpan?**
> Ya, mulai v2! Setiap transaksi yang di-checkout tersimpan di **localStorage** browser. Data tetap ada meskipun halaman di-refresh, namun akan hilang jika cache browser dibersihkan atau Rekap dihapus manual.

**Q: Bagaimana cara ekspor data ke Excel?**
> Buka panel **📊 Rekap Penjualan** → klik **📥 Ekspor ke CSV (Excel)**. File `.csv` langsung terunduh dan bisa dibuka di Microsoft Excel, Google Sheets, atau LibreOffice Calc.

**Q: Bisa digunakan offline?**
> Ya, sepenuhnya offline. Tidak ada CDN atau API eksternal yang dibutuhkan.

**Q: Bagaimana menambah item menu baru?**
> Edit array `MENU` di `app.js` seperti dijelaskan di bagian *Kustomisasi Menu* di atas.

**Q: Apakah bisa dipakai di HP?**
> Ya, tampilan responsif untuk layar mobile. Namun penggunaan terbaik pada tablet atau layar lebar.

**Q: Bagaimana cara menghubungkan printer?**
> Gunakan fungsi cetak bawaan browser (`Ctrl+P` atau tombol cetak struk). Atur printer thermal Anda melalui driver printer di OS.

---

## 📄 Lisensi

Bebas digunakan dan dimodifikasi untuk keperluan pribadi maupun komersial.

---

*Dibuat dengan ☕ untuk mempercepat pelayanan di kasir cafe.*
