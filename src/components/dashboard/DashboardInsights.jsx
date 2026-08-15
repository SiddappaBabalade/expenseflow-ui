import {
  FaWallet,
  FaClock,
  FaCheckCircle,
  FaChartLine,
} from "react-icons/fa";

import "../../styles/DashboardInsights.css";

export default function DashboardInsights({
  summary,
  expenses,
}) {

  const total =
    summary?.totalExpenses || 0;

  const approved =
    summary?.approvedExpenses || 0;

  const pending =
    summary?.pendingExpenses || 0;

  const approvedRate =
    total > 0
      ? ((approved / total) * 100).toFixed(1)
      : 0;

  const recentAmount =
    expenses
      .slice(0, 5)
      .reduce(
        (sum, e) => sum + Number(e.amount),
        0
      );

  const highestExpense =
    expenses.length > 0
      ? Math.max(
          ...expenses.map(e => Number(e.amount))
        )
      : 0;

  return (

    <div className="dashboard-insights">

      <div className="insight-card blue">

        <FaWallet className="insight-icon"/>

        <div>

          <h4>Highest Expense</h4>

          <h2>
            ₹{highestExpense.toLocaleString("en-IN")}
          </h2>

        </div>

      </div>

      <div className="insight-card orange">

        <FaClock className="insight-icon"/>

        <div>

          <h4>Pending Claims</h4>

          <h2>{pending}</h2>

        </div>

      </div>

      <div className="insight-card green">

        <FaCheckCircle className="insight-icon"/>

        <div>

          <h4>Approval Rate</h4>

          <h2>{approvedRate}%</h2>

        </div>

      </div>

      <div className="insight-card purple">

        <FaChartLine className="insight-icon"/>

        <div>

          <h4>Last 5 Expenses</h4>

          <h2>
            ₹{recentAmount.toLocaleString("en-IN")}
          </h2>

        </div>

      </div>

    </div>

  );

}