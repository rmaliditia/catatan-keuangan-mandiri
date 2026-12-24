// src/components/TransactionList.jsx (Iterasi 2 - Daftar, Filter, Search, & Hapus)
import { useState } from "react";

const formatRupiah = (amount) =>
  `Rp ${new Intl.NumberFormat("id-ID").format(amount)}`;

function TransactionList({ transactions, onDeleteTransaction }) {
  const [filter, setFilter] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredTransactions = transactions
    .filter((transaction) => {
      const matchType = filter === "Semua" ? true : transaction.type === filter;
      const matchSearch =
        normalizedQuery === "" ||
        transaction.title.toLowerCase().includes(normalizedQuery) ||
        transaction.category.toLowerCase().includes(normalizedQuery);
      return matchType && matchSearch;
    })
    .sort((a, b) => {
      if (b.date !== a.date) {
        return b.date.localeCompare(a.date);
      }
      return b.id - a.id;
    });

  return (
    <div>
      <div className="baris" style={{ justifyContent: "space-between" }}>
        <div className="baris">
          {["Semua", "Pemasukan", "Pengeluaran"].map((status) => (
            <button
              key={status}
              type="button"
              className={`tombol tombol-filter ${filter === status ? "aktif" : ""}`}
              onClick={() => setFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>
        <span style={{ fontSize: "13px", color: "#4B5563" }}>
          Menampilkan {filteredTransactions.length} dari {transactions.length}{" "}
          transaksi
        </span>
      </div>

      <div className="baris" style={{ marginTop: "12px" }}>
        <input
          className="input"
          style={{ flex: 1, minWidth: "180px" }}
          type="text"
          placeholder="Cari judul atau kategori transaksi..."
          aria-label="Cari transaksi"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button
            type="button"
            className="tombol tombol-filter"
            onClick={() => setSearchQuery("")}
          >
            Reset
          </button>
        )}
      </div>

      {filteredTransactions.length === 0 ? (
        <p className="kosong">
          {transactions.length === 0
            ? "Belum ada transaksi tercatat."
            : normalizedQuery
              ? "Tidak ada transaksi yang cocok dengan pencarian."
              : "Tidak ada transaksi pada tipe ini."}
        </p>
      ) : (
        <ul className="daftar-transaksi">
          {filteredTransactions.map((transaction) => {
            const sign = transaction.type === "Pemasukan" ? "+" : "-";
            return (
              <li key={transaction.id} className="item-transaksi">
                <div className="info-transaksi">
                  <p className="judul-transaksi">{transaction.title}</p>
                  <div className="meta-transaksi">
                    <span className={`badge badge-${transaction.type}`}>
                      {transaction.type}
                    </span>
                    <span>{transaction.category}</span>
                    <span>•</span>
                    <span>{transaction.date}</span>
                  </div>
                </div>

                <div className="aksi-transaksi">
                  <span className={`nominal nominal-${transaction.type}`}>
                    {sign}
                    {formatRupiah(transaction.amount)}
                  </span>
                  <button
                    type="button"
                    className="tombol tombol-hapus"
                    onClick={() => onDeleteTransaction(transaction.id)}
                  >
                    Hapus
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default TransactionList;
