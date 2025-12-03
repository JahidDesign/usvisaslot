import {
  Pie,
  PieChart,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = [
  "#22c55e",
  "#f97316",
  "#e11d48",
  "#38bdf8",
  "#a855f7",
  "#facc15",
  "#ec4899",
];

function ExpenseChart({ transactions }) {
  const categoryMap = {};

  transactions.forEach((tx) => {
    if (tx.type !== "expense") return;
    if (!categoryMap[tx.category]) {
      categoryMap[tx.category] = 0;
    }
    categoryMap[tx.category] += tx.amount;
  });

  const data = Object.entries(categoryMap).map(([category, amount]) => ({
    name: category,
    value: amount,
  }));

  return (
    <div className="h-full rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
      <h2 className="mb-1 text-sm font-semibold text-slate-100">
        Expenses by Category
      </h2>
      <p className="mb-4 text-xs text-slate-500">
        See where your money is going.
      </p>

      {data.length === 0 ? (
        <div className="flex h-48 items-center justify-center text-xs text-slate-500">
          Add some expenses to see the chart.
        </div>
      ) : (
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                paddingAngle={4}
              >
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#020617",
                  borderColor: "#1e293b",
                  borderRadius: "0.5rem",
                  fontSize: "12px",
                }}
                formatter={(value, name) => [
                  `₹${Number(value).toLocaleString("en-IN")}`,
                  name,
                ]}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="mt-3 space-y-1">
        {data.map((item, idx) => (
          <div
            key={item.name}
            className="flex items-center justify-between text-xs text-slate-300"
          >
            <div className="flex items-center gap-2">
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ backgroundColor: COLORS[idx % COLORS.length] }}
              />
              <span>{item.name}</span>
            </div>
            <span className="text-slate-400">
              ₹{item.value.toLocaleString("en-IN")}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ExpenseChart;
