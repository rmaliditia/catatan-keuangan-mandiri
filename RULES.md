# Aturan Teknis Proyek (AI & Developer Guardrails)

1. Gunakan React Functional Components berekstensi `.jsx` (tanpa TypeScript).
2. Dilarang menginstal library CSS, ikon, atau state management eksternal; gunakan class dari `src/App.css`.
3. Simpan seluruh komponen anak di dalam direktori `src/components/` dengan penamaan PascalCase (case-sensitive untuk kompatibilitas Linux/Vercel).
4. Gunakan nama prop dan kunci objek JSON (`id`, `title`, `amount`, `type`, `category`, `date`) persis seperti tertulis di `PRD.md` Bagian 3.
5. Seluruh pembaruan state array wajib immutable dan penyimpanan data wajib memakai kunci `localStorage` `"catatan-keuangan-data"`.
6. Setiap perubahan fitur wajib dikerjakan di _feature branch_ baru, lolos `npm run build` di lokal, lalu diajukan via Pull Request ke `main`.
