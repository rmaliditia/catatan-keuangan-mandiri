# Product Requirements Document (PRD) — Catatan Keuangan Pribadi

## 1. Tujuan Produk
Membangun aplikasi web **Catatan Keuangan Pribadi** berbasis React untuk mencatat transaksi pemasukan dan pengeluaran harian, memfilter serta mencari riwayat transaksi, memantau ringkasan saldo secara otomatis, dan menyimpan data secara persisten di browser menggunakan `localStorage`.

## 2. Pembagian Modul Fitur (Iteratif — 3 Pull Request)

### Iterasi 1: `src/components/TransactionForm.jsx` (`fitur/form-transaksi`)
- Form tambah transaksi dengan field:
  - Judul/keterangan (`title`): wajib diisi, maksimal 60 karakter.
  - Nominal (`amount`): wajib angka bulat positif (`> 0`).
  - Tipe (`type`): pilihan `"Pemasukan"` atau `"Pengeluaran"` (default `"Pengeluaran"`).
  - Kategori (`category`): menyesuaikan tipe transaksi:
    - Jika `"Pemasukan"`: `"Gaji"`, `"Uang Saku"`, `"Bonus"`, `"Lainnya"`.
    - Jika `"Pengeluaran"`: `"Konsumsi"`, `"Transportasi"`, `"Belanja"`, `"Tagihan"`, `"Lainnya"`.
    - Saat tipe berubah, kategori otomatis direset ke opsi pertama tipe yang dipilih.
  - Tanggal (`date`): input tanggal HTML (`YYYY-MM-DD`), default tanggal hari ini.
- Menampilkan pesan galat menggunakan class `.galat` jika judul melebihi 60 karakter atau nominal bernilai `<= 0` saat sudah diisi.
- Tombol submit (`Tambah Transaksi`) nonaktif (`disabled`) jika `title` kosong, `title.length > 60`, `amount <= 0`, atau `date` kosong.
- Saat dikirim, memanggil prop `onAddTransaction(newTransaction)` lalu mereset `title` dan `amount`.

### Iterasi 2: `src/components/TransactionList.jsx` (`fitur/daftar-filter-transaksi`)
- Menerima props: `transactions` dan `onDeleteTransaction`.
- Filter tipe transaksi lokal: `"Semua"`, `"Pemasukan"`, dan `"Pengeluaran"` menggunakan tombol `.tombol .tombol-filter` (`.aktif` untuk filter terpilih).
- Kotak pencarian lokal (`searchQuery`) dengan class `.input` untuk mencari berdasarkan `title` atau `category` secara *case-insensitive*, mengabaikan spasi berlebih (`trim()`), dan bekerja bersamaan (logika AND) dengan filter tipe.
- Menyediakan tombol `Reset` untuk mengosongkan `searchQuery` ketika teks pencarian tidak kosong.
- Mengurutkan tampilan daftar dari `date` terbaru ke terlama (jika tanggal sama, urutkan `id` terbaru ke terlama).
- Setiap baris menampilkan: judul, kategori, tanggal, badge tipe (`.badge-Pemasukan` hijau / `.badge-Pengeluaran` merah), nominal terformat Rupiah (`+Rp ...` / `-Rp ...`), dan tombol `Hapus` (`.tombol-hapus`).
- Jika hasil filter/pencarian kosong, tampilkan pesan informatif dengan class `.kosong`.

### Iterasi 3: `src/components/SummaryCards.jsx` (`fitur/ringkasan-saldo`)
- Menerima prop: `transactions`.
- Menghitung dan menampilkan 3 kartu ringkasan secara otomatis dari state `transactions`:
  - **Total Pemasukan** (jumlah semua `amount` dengan `type === "Pemasukan"`).
  - **Total Pengeluaran** (jumlah semua `amount` dengan `type === "Pengeluaran"`).
  - **Saldo Akhir** (`Total Pemasukan - Total Pengeluaran`), berwarna hijau jika `>= 0` dan merah jika `< 0`.
- Seluruh nilai uang diformat ke Rupiah (`Intl.NumberFormat('id-ID')`, contoh: `Rp 20.000`).
- Menampilkan jumlah total transaksi yang tersimpan.

## 3. Kontrak Struktur Data (WAJIB DIPATUHI AI & PENGEMBANG)
State array `transactions` di `src/App.jsx` menyimpan objek dengan kunci dan tipe data persis berikut:

```json
{
  "id": 1798070400000,
  "title": "Makan siang kantin",
  "amount": 20000,
  "type": "Pengeluaran",
  "category": "Konsumsi",
  "date": "2026-12-24"
}
```

- `id`: number (timestamp unik dari `Date.now()`)
- `title`: string (1–60 karakter, hasil `trim()`)
- `amount`: number (angka positif `> 0`)
- `type`: string (`"Pemasukan"` | `"Pengeluaran"`)
- `category`: string (sesuai daftar kategori di Iterasi 1)
- `date`: string (format `"YYYY-MM-DD"`)

## 4. Kriteria Penerimaan (Acceptance Criteria)
1. Seluruh pembaruan state array `transactions` wajib bersifat immutable (`[...transactions, newTransaction]` dan `.filter()`).
2. Data `transactions` tersimpan dan dimuat otomatis dari `localStorage` dengan kunci `"catatan-keuangan-data"` (dibungkus `try/catch` agar aman terhadap data tidak valid).
3. Nominal uang selalu ditampilkan dalam format Rupiah (`Rp ...`) menggunakan `Intl.NumberFormat('id-ID')`.
4. Setiap iterasi fitur dikembangkan pada *feature branch* terpisah dan masuk ke cabang `main` melalui Pull Request dengan deskripsi jelas.
5. Proyek lolos `npm run build` tanpa error dan ter-deploy aktif di Vercel (Preview & Production).