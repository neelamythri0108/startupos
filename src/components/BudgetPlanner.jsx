import { useMemo } from "react";

export default function BudgetPlanner({
  revenue,
  marketing,
  salaries,
  operations,
  cloud,
}) {
  const totalSpent = useMemo(() => {
    return (
      Number(marketing) +
      Number(salaries) +
      Number(operations) +
      Number(cloud)
    );
  }, [marketing, salaries, operations, cloud]);

  const remaining = revenue - totalSpent;

  const suggestions = [];

  if (marketing > revenue * 0.3)
    suggestions.push("Reduce Marketing Budget by 10-20%");

  if (cloud > revenue * 0.2)
    suggestions.push("Optimize Cloud Infrastructure Costs");

  if (operations > revenue * 0.25)
    suggestions.push("Review Operational Expenses");

  if (remaining < revenue * 0.1)
    suggestions.push("Increase Revenue or Reduce Spending");

  if (suggestions.length === 0)
    suggestions.push("Budget allocation looks healthy.");

  return (
    <div className="bg-slate-900 rounded-2xl p-6 mt-8">

      <h2 className="text-2xl font-bold text-white mb-6">
        Budget Planner
      </h2>

      <div className="grid md:grid-cols-2 gap-4">

        <div className="bg-slate-800 rounded-xl p-4">
          <p className="text-gray-400">Marketing</p>
          <h2 className="text-xl text-cyan-400 font-bold">
            ₹{marketing.toLocaleString()}
          </h2>
        </div>

        <div className="bg-slate-800 rounded-xl p-4">
          <p className="text-gray-400">Salaries</p>
          <h2 className="text-xl text-green-400 font-bold">
            ₹{salaries.toLocaleString()}
          </h2>
        </div>

        <div className="bg-slate-800 rounded-xl p-4">
          <p className="text-gray-400">Operations</p>
          <h2 className="text-xl text-yellow-400 font-bold">
            ₹{operations.toLocaleString()}
          </h2>
        </div>

        <div className="bg-slate-800 rounded-xl p-4">
          <p className="text-gray-400">Cloud</p>
          <h2 className="text-xl text-purple-400 font-bold">
            ₹{cloud.toLocaleString()}
          </h2>
        </div>

      </div>

      <div className="grid md:grid-cols-3 gap-5 mt-8">

        <div className="bg-green-900 rounded-xl p-5">
          <p>Total Revenue</p>
          <h2 className="text-2xl font-bold">
            ₹{revenue.toLocaleString()}
          </h2>
        </div>

        <div className="bg-red-900 rounded-xl p-5">
          <p>Total Budget Used</p>
          <h2 className="text-2xl font-bold">
            ₹{totalSpent.toLocaleString()}
          </h2>
        </div>

        <div
          className={`rounded-xl p-5 ${
            remaining >= 0 ? "bg-blue-900" : "bg-red-700"
          }`}
        >
          <p>Remaining Budget</p>

          <h2 className="text-2xl font-bold">
            ₹{remaining.toLocaleString()}
          </h2>
        </div>

      </div>

      <div className="mt-8 bg-slate-800 rounded-xl p-5">

        <h3 className="text-xl font-bold mb-4">
          AI Budget Suggestions
        </h3>

        <ul className="space-y-3">

          {suggestions.map((item, index) => (
            <li key={index}>
              ✅ {item}
            </li>
          ))}

        </ul>

      </div>

    </div>
  );
}