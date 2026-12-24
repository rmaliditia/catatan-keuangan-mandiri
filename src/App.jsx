// src/App.jsx (Integrasi PR 1 - TransactionForm)
import { useState, useEffect } from 'react';
import './App.css';
import TransactionForm from './components/TransactionForm';

const STORAGE_KEY = 'catatan-keuangan-data';

const INITIAL_TRANSACTIONS = [
  {
    id: 1798070400001,
    title: 'Uang saku bulanan',
    amount: 1500000,
    type: 'Pemasukan',
    category: 'Uang Saku',
    date: '2026-12-20',
  },
  {
    id: 1798070400002,
    title: 'Makan siang kantin',
    amount: 20000,
    type: 'Pengeluaran',
    category: 'Konsumsi',
    date: '2026-12-24',
  },
];

function App() {
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return INITIAL_TRANSACTIONS;
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : INITIAL_TRANSACTIONS;
    } catch {
      return INITIAL_TRANSACTIONS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    } catch {
      // Abaikan jika penyimpanan browser penuh atau diblokir
    }
  }, [transactions]);

  const handleAddTransaction = (newTransaction) => {
    setTransactions([...transactions, newTransaction]);
  };

  return (
    <div className="wadah">
      <header className="header-app">
        <h1>Catatan Keuangan Pribadi</h1>
        <p>Kelola pemasukan, pengeluaran, dan saldo harianmu</p>
      </header>

      <section className="kartu">
        <h2>Tambah Transaksi Baru</h2>
        <TransactionForm onAddTransaction={handleAddTransaction} />
      </section>

      <section className="kartu">
        <p style={{ margin: 0, fontSize: '14px', color: '#4B5563' }}>
          Total transaksi tersimpan di localStorage: <strong>{transactions.length}</strong>
        </p>
      </section>
    </div>
  );
}

export default App;