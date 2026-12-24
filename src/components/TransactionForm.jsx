// src/components/TransactionForm.jsx (Iterasi 1 - Form Tambah Transaksi)
import { useState } from 'react';

const CATEGORIES = {
  Pemasukan: ['Gaji', 'Uang Saku', 'Bonus', 'Lainnya'],
  Pengeluaran: ['Konsumsi', 'Transportasi', 'Belanja', 'Tagihan', 'Lainnya'],
};

const getTodayLocal = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

function TransactionForm({ onAddTransaction }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('Pengeluaran');
  const [category, setCategory] = useState(CATEGORIES.Pengeluaran[0]);
  const [date, setDate] = useState(getTodayLocal);

  const titleTooLong = title.length > 60;
  const amountEmpty = amount.trim() === '';
  const numericAmount = Number(amount);
  const amountInvalid =
    !amountEmpty && (!Number.isInteger(numericAmount) || numericAmount <= 0);

  const isInvalid =
    title.trim() === '' ||
    titleTooLong ||
    amountEmpty ||
    amountInvalid ||
    !date;

  const handleTypeChange = (e) => {
    const nextType = e.target.value;
    setType(nextType);
    setCategory(CATEGORIES[nextType][0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isInvalid) return;

    onAddTransaction({
      id: Date.now(),
      title: title.trim(),
      amount: numericAmount,
      type,
      category,
      date,
    });

    setTitle('');
    setAmount('');
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="field field-penuh">
          <label htmlFor="tx-title">Judul / Keterangan</label>
          <input
            id="tx-title"
            className="input"
            type="text"
            placeholder="Contoh: Makan siang kantin (maks. 60 karakter)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          {titleTooLong && (
            <p className="galat">
              Judul maksimal 60 karakter ({title.length}/60).
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="tx-amount">Nominal (Rp)</label>
          <input
            id="tx-amount"
            className="input"
            type="number"
            min="1"
            step="1"
            placeholder="Contoh: 25000"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          {amountInvalid && (
            <p className="galat">
              Nominal harus berupa angka bulat positif (&gt; 0).
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="tx-date">Tanggal</label>
          <input
            id="tx-date"
            className="input"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="tx-type">Tipe Transaksi</label>
          <select
            id="tx-type"
            className="select"
            value={type}
            onChange={handleTypeChange}
          >
            <option value="Pengeluaran">Pengeluaran</option>
            <option value="Pemasukan">Pemasukan</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="tx-category">Kategori</label>
          <select
            id="tx-category"
            className="select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES[type].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="field field-penuh">
          <button className="tombol" type="submit" disabled={isInvalid}>
            Tambah Transaksi
          </button>
        </div>
      </div>
    </form>
  );
}

export default TransactionForm;