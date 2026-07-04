import { useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const COLORS = ["#22c55e", "#ef4444", "#3b82f6", "#f59e0b"];

export default function FinanceChart({
  revenue,
  expenses,
  profit,
}) {
  const [chartType, setChartType] = useState("line");

  const monthlyData = [
    {
      month: "Jan",
      Revenue: revenue * 0.55,
      Expenses: expenses * 0.55,
      Profit: profit * 0.55,
    },
    {
      month: "Feb",
      Revenue: revenue * 0.72,
      Expenses: expenses * 0.68,
      Profit: profit * 0.75,
    },
    {
      month: "Mar",
      Revenue: revenue * 0.82,
      Expenses: expenses * 0.78,
      Profit: profit * 0.80,
    },
    {
      month: "Apr",
      Revenue: revenue,
      Expenses: expenses,
      Profit: profit,
    },
  ];

  const pieData = [
    {
      name: "Revenue",
      value: revenue,
    },
    {
      name: "Expenses",
      value: expenses,
    },
    {
      name: "Profit",
      value: profit,
    },
  ];

  return (
    <div className="bg-slate-900 rounded-2xl p-6 mt-8">

      <div className="flex justify-between items-center mb-5">

        <h2 className="text-2xl font-bold text-white">
          Revenue Analytics
        </h2>

        <select
          value={chartType}
          onChange={(e) => setChartType(e.target.value)}
          className="bg-slate-800 text-white rounded-lg px-3 py-2"
        >
          <option value="line">Line Chart</option>
          <option value="bar">Bar Chart</option>
          <option value="pie">Pie Chart</option>
        </select>

      </div>

      <div style={{ width: "100%", height: 350 }}>

        <ResponsiveContainer>

          {chartType === "line" && (

            <LineChart data={monthlyData}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="month" />

              <YAxis />

              <Tooltip />

              <Legend />

              <Line
                type="monotone"
                dataKey="Revenue"
                stroke="#22c55e"
                strokeWidth={3}
              />

              <Line
                type="monotone"
                dataKey="Expenses"
                stroke="#ef4444"
                strokeWidth={3}
              />

              <Line
                type="monotone"
                dataKey="Profit"
                stroke="#3b82f6"
                strokeWidth={3}
              />

            </LineChart>

          )}

          {chartType === "bar" && (

            <BarChart data={monthlyData}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="month" />

              <YAxis />

              <Tooltip />

              <Legend />

              <Bar dataKey="Revenue" fill="#22c55e" />

              <Bar dataKey="Expenses" fill="#ef4444" />

              <Bar dataKey="Profit" fill="#3b82f6" />

            </BarChart>

          )}

          {chartType === "pie" && (

            <PieChart>

              <Tooltip />

              <Legend />

              <Pie
                data={pieData}
                dataKey="value"
                outerRadius={120}
                label
              >
                {pieData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>

            </PieChart>

          )}

        </ResponsiveContainer>

      </div>

    </div>
  );
}