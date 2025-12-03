function TransactionTable({ transactions }) {
  return (
    <div className="mt-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-100">
          Recent Transactions
        </h2>
        <span className="text-xs text-slate-500">
          {transactions.length} record{transactions.length !== 1 ? "s" : ""}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400">
              <th className="py-2 pr-4">Date</th>
              <th className="py-2 pr-4">Type</th>
              <th className="py-2 pr-4">Category</th>
              <th className="py-2 pr-4 text-right">Amount</th>
              <th className="py-2">Note</th>
            </tr>
          </thead>
          <tbody>
            {transactions.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="py-4 text-center text-slate-500"
                >
                  No transactions yet. Add one above.
                </td>
              </tr>
            )}
            {transactions.map((tx) => (
              <tr
                key={tx.id}
                className="border-b border-slate-900/60 last:border-none"
              >
                <td className="py-2 pr-4 text-slate-300">
                  {tx.date}
                </td>
                <td className="py-2 pr-4">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                      tx.type === "income"
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "bg-rose-500/10 text-rose-400"
                    }`}
                  >
                    {tx.type === "income" ? "Income" : "Expense"}
                  </span>
                </td>
                <td className="py-2 pr-4 text-slate-200">
                  {tx.category}
                </td>
                <td className="py-2 pr-4 text-right font-medium text-slate-100">
                  {tx.type === "expense" ? "-" : "+"}₹
                  {tx.amount.toLocaleString("en-IN")}
                </td>
                <td className="py-2 text-slate-400">{tx.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TransactionTable;
