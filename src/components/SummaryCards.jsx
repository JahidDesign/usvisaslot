function SummaryCards({ summary }) {
  const { income, expense, balance } = summary;

  const cards = [
    {
      label: "Total Income",
      value: income,
      accent: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      label: "Total Expense",
      value: expense,
      accent: "text-rose-400",
      bg: "bg-rose-500/10",
    },
    {
      label: "Balance",
      value: balance,
      accent: "text-sky-400",
      bg: "bg-sky-500/10",
    },
  ];

  return (
    <div className="grid gap-3 md:grid-cols-3">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-sm shadow-emerald-500/5"
        >
          <div className="text-xs uppercase tracking-[0.14em] text-slate-400">
            {card.label}
          </div>
          <div className="mt-2 flex items-end justify-between">
            <div className={`text-xl font-semibold ${card.accent}`}>
              ₹{card.value.toLocaleString("en-IN")}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default SummaryCards;
