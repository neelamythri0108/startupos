import {
  FaTriangleExclamation,
  FaCircleCheck,
  FaArrowTrendUp,
} from "react-icons/fa6";

export default function RiskAnalysis({
  revenue,
  expenses,
  cash,
}) {
  const profit = revenue - expenses;
  const burnRate = expenses;

  const runway =
    burnRate > 0 ? (cash / burnRate).toFixed(1) : "∞";

  const risks = [];
  const opportunities = [];

  if (profit < 0)
    risks.push("Startup is operating at a loss.");

  if (runway < 6)
    risks.push("Cash runway is below 6 months.");

  if (expenses > revenue * 0.8)
    risks.push("Expenses are consuming most of the revenue.");

  if (cash < revenue)
    risks.push("Low cash reserve.");

  if (profit > 0)
    opportunities.push("Healthy profitability.");

  if (runway >= 12)
    opportunities.push("Strong financial runway.");

  if (revenue > expenses * 1.5)
    opportunities.push("Revenue growth supports expansion.");

  if (opportunities.length === 0)
    opportunities.push("Improve profitability to unlock growth.");

  return (
    <div className="bg-slate-900 rounded-2xl p-6 mt-8">

      <h2 className="text-2xl font-bold mb-6">
        Risk Analysis
      </h2>

      <div className="grid md:grid-cols-2 gap-6">

        <div className="bg-red-950 rounded-xl p-5">

          <div className="flex items-center gap-3 mb-5">

            <FaTriangleExclamation
              className="text-red-400"
              size={24}
            />

            <h3 className="text-xl font-bold text-red-300">
              Risks
            </h3>

          </div>

          <ul className="space-y-3">

            {risks.map((risk, index) => (
              <li key={index}>
                • {risk}
              </li>
            ))}

          </ul>

        </div>

        <div className="bg-green-950 rounded-xl p-5">

          <div className="flex items-center gap-3 mb-5">

            <FaCircleCheck
              className="text-green-400"
              size={24}
            />

            <h3 className="text-xl font-bold text-green-300">
              Opportunities
            </h3>

          </div>

          <ul className="space-y-3">

            {opportunities.map((item, index) => (
              <li key={index}>
                • {item}
              </li>
            ))}

          </ul>

        </div>

      </div>

      <div className="mt-8 bg-slate-800 rounded-xl p-6">

        <div className="flex items-center gap-3 mb-5">

          <FaArrowTrendUp
            className="text-cyan-400"
            size={24}
          />

          <h3 className="text-xl font-bold">
            AI Recommendations
          </h3>

        </div>

        <ul className="space-y-3">

          <li>
            ✅ Reduce unnecessary operational expenses.
          </li>

          <li>
            ✅ Maintain at least 12 months of runway.
          </li>

          <li>
            ✅ Increase recurring revenue through subscriptions.
          </li>

          <li>
            ✅ Focus on customer retention before rapid hiring.
          </li>

          <li>
            ✅ Improve investor readiness by reducing burn rate.
          </li>

        </ul>

      </div>

      <div className="mt-8 bg-cyan-950 rounded-xl p-6">

        <h3 className="text-xl font-bold mb-4">
          Overall Financial Risk
        </h3>

        <div className="w-full bg-slate-700 rounded-full h-4">

          <div
            className={`h-4 rounded-full ${
              runway >= 12
                ? "bg-green-500 w-1/4"
                : runway >= 6
                ? "bg-yellow-500 w-2/4"
                : "bg-red-500 w-full"
            }`}
          />

        </div>

        <p className="mt-4 text-gray-300">
          {runway >= 12
            ? "🟢 Low Risk"
            : runway >= 6
            ? "🟡 Moderate Risk"
            : "🔴 High Risk"}
        </p>

      </div>

    </div>
  );
}