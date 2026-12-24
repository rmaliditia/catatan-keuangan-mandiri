// src/App.jsx (Integrasi Lengkap PR 3 - SummaryCards + Form + List)
import { useState, useEffect } from "react";
import "./App.css";
import SummaryCards from "./components/SummaryCards";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";

const STORAGE_KEY = "catatan-keuangan-data";

const INITIAL_TRANSACTIONS = [
  {
    id: 1798070400001,
    title: "Uang saku bulanan",
    amount: 1500000,
    type: "Pemasukan",
    category: "Uang Saku",
    date: "2026-12-20",
  },
  {
    id: 1798070400002,
    title: "Makan siang kantin",
    amount: 20000,
    type: "Pengeluaran",
    category: "Konsumsi",
    date: "2026-12-24",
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

  const handleDeleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  return (
    <div className="wadah">
      <header className="header-app">
        <h1>Catatan Keuangan Pribadi</h1>
        <p>Kelola pemasukan, pengeluaran, dan saldo harianmu</p>
      </header>

      <SummaryCards transactions={transactions} />

      <section className="kartu">
        <h2>Tambah Transaksi Baru</h2>
        <TransactionForm onAddTransaction={handleAddTransaction} />
      </section>

      <section className="kartu">
        <h2>Daftar Transaksi</h2>
        <TransactionList
          transactions={transactions}
          onDeleteTransaction={handleDeleteTransaction}
        />
      </section>
    </div>
  );
}

export default App;
