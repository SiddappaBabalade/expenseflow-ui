import {
    FaWallet,
    FaCheckCircle,
    FaTimesCircle,
    FaClock,
    FaMoneyBillWave,
    FaChartLine
} from "react-icons/fa";

import "../../styles/DashboardStats.css";

export default function DashboardStats({ summary }) {

    const cards = [
        {
            title: "Total Expenses",
            value: summary?.totalExpenses ?? 0,
            icon: <FaWallet />,
            color: "#2563eb"
        },
        {
            title: "Pending",
            value: summary?.pendingExpenses ?? 0,
            icon: <FaClock />,
            color: "#f59e0b"
        },
        {
            title: "Approved",
            value: summary?.approvedExpenses ?? 0,
            icon: <FaCheckCircle />,
            color: "#16a34a"
        },
        {
            title: "Rejected",
            value: summary?.rejectedExpenses ?? 0,
            icon: <FaTimesCircle />,
            color: "#dc2626"
        },
        {
            title: "Submitted Amount",
            value: `₹${(summary?.totalAmountSubmitted ?? 0).toLocaleString("en-IN")}`,
            icon: <FaMoneyBillWave />,
            color: "#0ea5e9"
        },
        {
            title: "Approved Amount",
            value: `₹${(summary?.totalAmountApproved ?? 0).toLocaleString("en-IN")}`,
            icon: <FaChartLine />,
            color: "#15803d"
        }
    ];

    return (
        <div className="stats-grid">

            {cards.map((card, index) => (

                <div
                    className="stat-card"
                    key={index}
                    style={{ borderTop: `5px solid ${card.color}` }}
                >

                    <div
                        className="stat-icon"
                        style={{ color: card.color }}
                    >
                        {card.icon}
                    </div>

                    <div className="stat-content">

                        <h4>{card.title}</h4>

                        <h2 style={{ color: card.color }}>
                            {card.value}
                        </h2>

                    </div>

                </div>

            ))}

        </div>
    );

}