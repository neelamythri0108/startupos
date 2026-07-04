import { useState } from "react";
import { askAI } from "../services/openrouter";

import KPICards from "../components/KPICards";
import FinanceChart from "../components/FinanceChart";
import BudgetPlanner from "../components/BudgetPlanner";
import InvestorCards from "../components/InvestorCards";
import HealthScore from "../components/HealthScore";
import RiskAnalysis from "../components/RiskAnalysis";
import RevenueForecast from "../components/RevenueForecast";

export default function Finance() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const [revenue, setRevenue] = useState(500000);
  const [expenses, setExpenses] = useState(300000);
  const [cash, setCash] = useState(2000000);

  const [marketing, setMarketing] = useState(50000);
  const [salaries, setSalaries] = useState(150000);
  const [operations, setOperations] = useState(60000);
  const [cloud, setCloud] = useState(40000);

  const [industry, setIndustry] = useState("AI SaaS");
  const [fundingGoal, setFundingGoal] = useState(20000000);

  const profit = revenue - expenses;

  async function analyzeFinance() {
    if (!input.trim()) return;

    setLoading(true);

    const response = await askAI(
      `You are StartupOS Virtual CFO.

Analyze the startup.

Give:

Financial Health

Revenue Analysis

Expense Optimization

Burn Rate

Runway

Budget Suggestions

Investor Suggestions

Funding Advice

Risk Analysis

Growth Opportunities

Next 90 Day Plan

Respond professionally in bullet points.`,
      input
    );

    setResult(response);
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">

      <h1 className="text-4xl font-bold">
        💰 Finance Agent
      </h1>

      <p className="text-gray-400 mt-2">
        AI Virtual CFO Dashboard
      </p>

      <div className="grid md:grid-cols-3 gap-4 mt-8">

        <input
          type="number"
          value={revenue}
          onChange={(e)=>setRevenue(Number(e.target.value))}
          placeholder="Revenue"
          className="bg-slate-900 rounded-xl p-3"
        />

        <input
          type="number"
          value={expenses}
          onChange={(e)=>setExpenses(Number(e.target.value))}
          placeholder="Expenses"
          className="bg-slate-900 rounded-xl p-3"
        />

        <input
          type="number"
          value={cash}
          onChange={(e)=>setCash(Number(e.target.value))}
          placeholder="Cash Balance"
          className="bg-slate-900 rounded-xl p-3"
        />

        <input
          type="number"
          value={marketing}
          onChange={(e)=>setMarketing(Number(e.target.value))}
          placeholder="Marketing Budget"
          className="bg-slate-900 rounded-xl p-3"
        />

        <input
          type="number"
          value={salaries}
          onChange={(e)=>setSalaries(Number(e.target.value))}
          placeholder="Salary Budget"
          className="bg-slate-900 rounded-xl p-3"
        />

        <input
          type="number"
          value={operations}
          onChange={(e)=>setOperations(Number(e.target.value))}
          placeholder="Operations Budget"
          className="bg-slate-900 rounded-xl p-3"
        />

        <input
          type="number"
          value={cloud}
          onChange={(e)=>setCloud(Number(e.target.value))}
          placeholder="Cloud Budget"
          className="bg-slate-900 rounded-xl p-3"
        />

        <input
          type="text"
          value={industry}
          onChange={(e)=>setIndustry(e.target.value)}
          placeholder="Industry"
          className="bg-slate-900 rounded-xl p-3"
        />

        <input
          type="number"
          value={fundingGoal}
          onChange={(e)=>setFundingGoal(Number(e.target.value))}
          placeholder="Funding Goal"
          className="bg-slate-900 rounded-xl p-3"
        />

      </div>

      <KPICards
        revenue={revenue}
        expenses={expenses}
        cash={cash}
      />

      <FinanceChart
        revenue={revenue}
        expenses={expenses}
        profit={profit}
      />

      <BudgetPlanner
        revenue={revenue}
        marketing={marketing}
        salaries={salaries}
        operations={operations}
        cloud={cloud}
      /><InvestorCards
        industry={industry}
        fundingGoal={fundingGoal}
      />

      <HealthScore
        revenue={revenue}
        expenses={expenses}
        cash={cash}
      />

      <RiskAnalysis
        revenue={revenue}
        expenses={expenses}
        cash={cash}
      />

      <RevenueForecast
        revenue={revenue}
        expenses={expenses}
      />

      <div className="bg-slate-900 rounded-2xl p-6 mt-8">

        <h2 className="text-2xl font-bold">
          🤖 AI Virtual CFO
        </h2>

        <p className="text-gray-400 mt-2">
          Ask anything about your startup's finances.
        </p>

        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Example: Revenue ₹5 lakh/month, Expenses ₹3 lakh/month, Cash ₹20 lakh. Should I raise funding? How can I improve profitability?"
          className="w-full h-44 mt-6 bg-slate-800 rounded-xl p-4 border border-slate-700 outline-none"
        />

        <button
          onClick={analyzeFinance}
          disabled={loading}
          className="mt-5 bg-green-600 hover:bg-green-500 disabled:bg-gray-600 px-6 py-3 rounded-xl font-semibold transition"
        >
          {loading ? "Analyzing..." : "Analyze Finance"}
        </button>

        <div className="mt-6 bg-slate-800 rounded-xl p-5 whitespace-pre-wrap min-h-[220px]">
          {result || "Your AI financial report will appear here..."}
        </div>

      </div>

      <div className="grid md:grid-cols-3 gap-5 mt-8">

        <div className="bg-gradient-to-r from-green-700 to-green-600 rounded-xl p-5">
          <h3 className="text-lg font-bold">
            💹 Profit
          </h3>

          <p className="text-3xl font-bold mt-2">
            ₹{profit.toLocaleString()}
          </p>
        </div>

        <div className="bg-gradient-to-r from-blue-700 to-cyan-600 rounded-xl p-5">
          <h3 className="text-lg font-bold">
            🏦 Cash Reserve
          </h3>

          <p className="text-3xl font-bold mt-2">
            ₹{cash.toLocaleString()}
          </p>
        </div>

        <div className="bg-gradient-to-r from-purple-700 to-indigo-600 rounded-xl p-5">
          <h3 className="text-lg font-bold">
            🎯 Funding Goal
          </h3>

          <p className="text-3xl font-bold mt-2">
            ₹{fundingGoal.toLocaleString()}
          </p>
        </div>

      </div>

      <div className="mt-10 text-center text-gray-500 border-t border-slate-800 pt-6">
        <p>
          StartupOS • Finance Agent • AI Virtual CFO
        </p>

        <p className="text-sm mt-2">
          Built for startup founders to monitor revenue, expenses, investor readiness, runway, and financial health.
        </p>
      </div>

    </div>
  );
}