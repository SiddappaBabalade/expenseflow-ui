import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  AreaChart,
  Area,
  BarChart,
  Bar,
} from "recharts";

import "../../styles/DashboardCharts.css";

export default function DashboardCharts({ summary, expenses }) {

  const pieData = [
    {
      name: "Approved",
      value: summary?.approvedExpenses || 0,
    },
    {
      name: "Pending",
      value: summary?.pendingExpenses || 0,
    },
    {
      name: "Rejected",
      value: summary?.rejectedExpenses || 0,
    },
  ];

  const COLORS = [
    "#22c55e",
    "#f59e0b",
    "#ef4444",
  ];

  const monthlyData = expenses
    .slice(0, 6)
    .reverse()
    .map((e) => ({
      month: new Date(e.expenseDate).toLocaleDateString(
        "en-IN",
        { month: "short" }
      ),
      amount: Number(e.amount),
    }));

  const categoryData = {};

  expenses.forEach((e) => {
    categoryData[e.category] =
      (categoryData[e.category] || 0) +
      Number(e.amount);
  });

  const categoryChart = Object.entries(categoryData).map(
    ([category, amount]) => ({
      category,
      amount,
    })
  );

  return (
    <div className="dashboard-charts">

      {/* Expense Status */}
      <div className="chart-card">
        <h3>Expense Status</h3>

        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
  data={pieData}
  dataKey="value"
  cx="50%"
  cy="47%"
  outerRadius={85}
  label={({ value }) => value}
  labelLine={false}
>
              {pieData.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index]}
                />
              ))}
            </Pie>

            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Monthly Trend */}
      <div className="chart-card">
        <h3>Monthly Expense Trend</h3>

        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="amount"
              stroke="#2563eb"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Area Chart */}
      <div className="chart-card">
        <h3>Expense Growth</h3>

        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={monthlyData}>
            <defs>
              <linearGradient
                id="colorExpense"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="#3b82f6"
                  stopOpacity={0.8}
                />

                <stop
                  offset="95%"
                  stopColor="#3b82f6"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="amount"
              stroke="#2563eb"
              fillOpacity={1}
              fill="url(#colorExpense)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Category Chart */}
      <div className="chart-card">
        <h3>Expense by Category</h3>

        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={categoryChart}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="category" />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="amount"
              fill="#4f46e5"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}