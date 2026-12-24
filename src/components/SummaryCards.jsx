// src/components/SummaryCards.jsx (Iterasi 3 - Ringkasan Saldo Otomatis)

const formatRupiah = (amount) => {
  const formatted = new Intl.NumberFormat('id-ID').format(Math.abs(amount));
  return amount < 0 ? `-Rp ${formatted}` : `Rp ${formatted}`;
};

function SummaryCards({ transactions }) {
  const totalIncome = transactions
    .filter((t) => t.type === 'Pemasukan')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'Pengeluaran')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;
  const balanceClass = balance < 0 ? 'nilai-negatif' : 'nilai-positif';

  return (
    <section aria-label="Ringkasan Keuangan">
      <div className="grid-ringkasan">
        <div className="kartu-ringkasan">
          <p className="label-ringkasan">Total Pemasukan</p>
          <p className="nilai-ringkasan nilai-pemasukan">
            {formatRupiah(totalIncome)}
          </p>
        </div>

        <div className="kartu-ringkasan">
          <p className="label-ringkasan">Total Pengeluaran</p>
          <p className="nilai-ringkasan nilai-pengeluaran">
            {formatRupiah(totalExpense)}
          </p>
        </div>

        <div className="kartu-ringkasan">
          <p className="label-ringkasan">Saldo Akhir</p>
          <p className={`nilai-ringkasan ${balanceClass}`}>
            {formatRupiah(balance)}
          </p>
        </div>
      </div>

      <p className="info-total">
        Total transaksi tersimpan: <strong>{transactions.length}</strong>
      </p>
    </section>
  );
}

export default SummaryCards;