import { useMemo, useState } from "react";
import Layout from "../components/Layout";
import TransactionForm from "../components/TransactionForm";
import TransactionTable from "../components/TransactionTable";
import SummaryCards from "../components/SummaryCards";
import ExpenseChart from "../components/ExpenseChart";

const initialData = [
  { id: 1, type: "income", category: "Salary", amount: 60000, date: "2025-12-01", note: "Monthly salary" },
  { id: 2, type: "expense", category: "Food", amount: 2500, date: "2025-12-02", note: "Groceries" },
  { id: 3, type: "expense", category: "Transport", amount: 800, date: "2025-12-02", note: "Cab" },
  { id: 4, type: "income", category: "Freelance", amount: 12000, date: "2025-11-29", note: "Side project" },
];

function FinanceDashboard() {
  const [transactions, setTransactions] = useState(initialData);
  const [filterType, setFilterType] = useState("all");
  const [filterMonth, setFilterMonth] = useState("all");

  const handleAddTransaction = (tx) => {
    setTransactions((prev) => [
      { ...tx, id: Date.now() },
      ...prev,
    ]);
  };

  const filteredTransactions = useMemo(() => {
    return transactions.filter((tx) => {
      if (filterType !== "all" && tx.type !== filterType) return false;
      if (filterMonth !== "all") {
        const [y, m] = tx.date.split("-"); // YYYY-MM-DD
        if (`${y}-${m}` !== filterMonth) return false;
      }
      return true;
    });
  }, [transactions, filterType, filterMonth]);

  const summary = useMemo(() => {
    let income = 0;
    let expense = 0;
    transactions.forEach((tx) => {
      if (tx.type === "income") income += tx.amount;
      else expense += tx.amount;
    });
    return {
      income,
      expense,
      balance: income - expense,
    };
  }, [transactions]);

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-white">Finance Dashboard</h1>
            <p className="text-sm text-slate-400">
              Track your income & expenses, stay on top of your money.
            </p>
          </div>

          <div className="flex gap-3">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>

            <select
              value={filterMonth}
              onChange={(e) => setFilterMonth(e.target.value)}
              className="rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="all">All Months</option>
              <option value="2025-11">Nov 2025</option>
              <option value="2025-12">Dec 2025</option>
            </select>
          </div>
        </div>

        {/* Summary */}
        <SummaryCards summary={summary} />

        {/* Main content */}
        <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr),minmax(0,1.5fr)]">
          <div className="space-y-4">
            <TransactionForm onAdd={handleAddTransaction} />
            <TransactionTable transactions={filteredTransactions} />
          </div>
          <ExpenseChart transactions={transactions} />
        </div>
      </div>
    </Layout>
  );
}

export default FinanceDashboard;
