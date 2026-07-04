import {
  CircularProgressbar,
  buildStyles,
} from "react-circular-progressbar";

import "react-circular-progressbar/dist/styles.css";

export default function HealthScore({
  revenue,
  expenses,
  cash,
}) {
  const profit = revenue - expenses;

  const burnRate = expenses;

  const runway =
    burnRate > 0 ? (cash / burnRate).toFixed(1) : "∞";

  const margin = revenue > 0
    ? ((profit / revenue) * 100).toFixed(1)
    : 0;

  let score = 100;

  if (profit < 0) score -= 25;
  if (runway < 6) score -= 20;
  if (margin < 20) score -= 15;

  if (score < 0) score = 0;

  const status =
    score >= 85
      ? "Excellent"
      : score >= 70
      ? "Good"
      : score >= 50
      ? "Average"
      : "Needs Attention";

  return (
    <div className="bg-slate-900 rounded-2xl p-6 mt-8">

      <h2 className="text-2xl font-bold mb-6">
        Financial Health
      </h2>

      <div className="grid md:grid-cols-2 gap-8">

        <div className="flex flex-col items-center">

          <div className="w-52 h-52">

            <CircularProgressbar
              value={score}
              text={`${score}/100`}
              styles={buildStyles({
                pathColor:
                  score >= 80
                    ? "#22c55e"
                    : score >= 60
                    ? "#eab308"
                    : "#ef4444",
                textColor: "#ffffff",
                trailColor: "#1e293b",
              })}
            />

          </div>

          <h2 className="mt-5 text-2xl font-bold">
            {status}
          </h2>

        </div>

        <div className="space-y-4">

          <div className="bg-slate-800 p-4 rounded-xl">

            <p className="text-gray-400">
              Net Profit
            </p>

            <h2 className="text-2xl font-bold text-green-400">
              ₹{profit.toLocaleString()}
            </h2>

          </div>

          <div className="bg-slate-800 p-4 rounded-xl">

            <p className="text-gray-400">
              Burn Rate
            </p>

            <h2 className="text-2xl font-bold text-red-400">
              ₹{burnRate.toLocaleString()}/month
            </h2>

          </div>

          <div className="bg-slate-800 p-4 rounded-xl">

            <p className="text-gray-400">
              Runway
            </p>

            <h2 className="text-2xl font-bold text-cyan-400">
              {runway} Months
            </h2>

          </div>

          <div className="bg-slate-800 p-4 rounded-xl">

            <p className="text-gray-400">
              Profit Margin
            </p>

            <h2 className="text-2xl font-bold text-yellow-400">
              {margin}%
            </h2>

          </div>

        </div>

      </div>

      <div className="mt-8 bg-slate-800 rounded-xl p-5">

        <h3 className="text-xl font-bold mb-4">
          AI Financial Insights
        </h3>

        <ul className="space-y-3">

          <li>
            ✅ Current runway supports approximately <b>{runway} months</b> of operations.
          </li>

          <li>
            ✅ Profit margin is <b>{margin}%</b>.
          </li>

          <li>
            ✅ Financial Health Score: <b>{score}/100</b>.
          </li>

          <li>
            ✅ Focus on increasing recurring revenue and reducing burn rate for stronger investor confidence.
          </li>

        </ul>

      </div>

    </div>
  );
}