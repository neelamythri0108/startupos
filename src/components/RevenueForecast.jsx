import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function RevenueForecast({
  revenue,
  expenses,
}) {
  const growth = 0.15;

  const data = [
    {
      month: "Current",
      revenue,
      profit: revenue - expenses,
    },
    {
      month: "Month 1",
      revenue: Math.round(revenue * (1 + growth)),
      profit: Math.round(revenue * (1 + growth) - expenses),
    },
    {
      month: "Month 2",
      revenue: Math.round(revenue * (1 + growth * 2)),
      profit: Math.round(revenue * (1 + growth * 2) - expenses),
    },
    {
      month: "Month 3",
      revenue: Math.round(revenue * (1 + growth * 3)),
      profit: Math.round(revenue * (1 + growth * 3) - expenses),
    },
  ];

  const finalRevenue = data[data.length - 1].revenue;
  const growthPercent = (
    ((finalRevenue - revenue) / revenue) *
    100
  ).toFixed(1);

  return (
    <div className="bg-slate-900 rounded-2xl p-6 mt-8">

      <div className="flex justify-between items-center">

        <div>

          <h2 className="text-2xl font-bold">
            Revenue Forecast
          </h2>

          <p className="text-gray-400">
            AI predicts the next 3 months
          </p>

        </div>

        <div className="bg-green-600 px-4 py-2 rounded-lg">
          +{growthPercent}% Growth
        </div>

      </div>

      <div style={{ width: "100%", height: 320 }}>

        <ResponsiveContainer>

          <LineChart data={data}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Line
              dataKey="revenue"
              stroke="#22c55e"
              strokeWidth={3}
            />

            <Line
              dataKey="profit"
              stroke="#3b82f6"
              strokeWidth={3}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

      <div className="grid md:grid-cols-4 gap-4 mt-8">

        {data.map((item) => (

          <div
            key={item.month}
            className="bg-slate-800 rounded-xl p-4"
          >

            <p className="text-gray-400">
              {item.month}
            </p>

            <h2 className="text-xl font-bold text-green-400 mt-2">
              ₹{item.revenue.toLocaleString()}
            </h2>

            <p className="text-cyan-400 mt-2">
              Profit ₹{item.profit.toLocaleString()}
            </p>

          </div>

        ))}

      </div>

      <div className="mt-8 bg-slate-800 rounded-xl p-5">

        <h3 className="text-xl font-bold mb-3">
          AI Forecast Summary
        </h3>

        <ul className="space-y-2">

          <li>📈 Expected growth: <b>{growthPercent}%</b></li>

          <li>💰 Revenue expected to reach <b>₹{finalRevenue.toLocaleString()}</b></li>

          <li>🚀 Maintain current growth and control expenses.</li>

          <li>🎯 This trajectory improves investor readiness.</li>

        </ul>

      </div>

    </div>
  );
}