import { FaArrowTrendUp, FaArrowTrendDown } from "react-icons/fa6";
import {
  MdAttachMoney,
  MdSavings,
  MdTrendingUp,
  MdWarning,
} from "react-icons/md";

export default function KPICards({
  revenue,
  expenses,
  cash,
}) {
  const profit = revenue - expenses;
  const burnRate = expenses;
  const runway =
    burnRate > 0 ? Math.floor(cash / burnRate) : "∞";

  const health =
    profit > 0
      ? 92
      : revenue > expenses * 0.8
      ? 75
      : 45;

  const cards = [
    {
      title: "Revenue",
      value: `₹${revenue.toLocaleString()}`,
      color: "text-green-400",
      icon: <MdTrendingUp size={28} />,
    },
    {
      title: "Expenses",
      value: `₹${expenses.toLocaleString()}`,
      color: "text-red-400",
      icon: <FaArrowTrendDown size={24} />,
    },
    {
      title: "Profit",
      value: `₹${profit.toLocaleString()}`,
      color: profit >= 0 ? "text-cyan-400" : "text-red-400",
      icon: <MdAttachMoney size={28} />,
    },
    {
      title: "Cash",
      value: `₹${cash.toLocaleString()}`,
      color: "text-yellow-400",
      icon: <MdSavings size={28} />,
    },
    {
      title: "Runway",
      value: `${runway} Months`,
      color: "text-purple-400",
      icon: <FaArrowTrendUp size={24} />,
    },
    {
      title: "Health Score",
      value: `${health}/100`,
      color: "text-green-300",
      icon: <MdWarning size={28} />,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-6 gap-5">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-slate-900 rounded-2xl p-5 shadow-lg border border-slate-800 hover:border-cyan-500 transition"
        >
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-400 text-sm">{card.title}</p>

              <h2 className={`text-2xl font-bold mt-2 ${card.color}`}>
                {card.value}
              </h2>
            </div>

            <div className={card.color}>{card.icon}</div>
          </div>
        </div>
      ))}
    </div>
  );
}