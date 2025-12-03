import { useState } from "react";

const todayStr = new Date().toISOString().slice(0, 10); // YYYY-MM-DD

function TransactionForm({ onAdd }) {
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(todayStr);
  const [note, setNote] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const amt = Number(amount);
    if (!category || !amt || amt <= 0) return;

    onAdd({
      type,
      category,
      amount: amt,
      date,
      note,
    });

    setCategory("");
    setAmount("");
    setNote("");
    setType("expense");
    setDate(todayStr);
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 shadow-sm shadow-emerald-500/5">
      <h2 className="mb-3 text-sm font-semibold text-slate-100">
        Add Transaction
      </h2>
      <form
        onSubmit={handleSubmit}
        className="grid gap-3 md:grid-cols-2 lg:grid-cols-4"
      >
        <div className="flex flex-col gap-1">
          <label className="text-xs text-slate-400">Type</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="rounded-md border border-slate-700 bg-slate-950 px-2.5 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-slate-400">Category</label>
          <input
            type="text"
            placeholder="Food, Rent, Salary..."
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-md border border-slate-700 bg-slate-950 px-2.5 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-slate-400">Amount</label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="rounded-md border border-slate-700 bg-slate-950 px-2.5 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="0.00"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-slate-400">Date</label>
          <input
            type="date"
            value={date}
            max={todayStr}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-md border border-slate-700 bg-slate-950 px-2.5 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="md:col-span-2 lg:col-span-3 flex flex-col gap-1">
          <label className="text-xs text-slate-400">Note (optional)</label>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="rounded-md border border-slate-700 bg-slate-950 px-2.5 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="Short note..."
          />
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center rounded-md bg-emerald-500 px-3 py-2 text-sm font-medium text-slate-950 transition hover:bg-emerald-400"
          >
            Add
          </button>
        </div>
      </form>
    </div>
  );
}

export default TransactionForm;
