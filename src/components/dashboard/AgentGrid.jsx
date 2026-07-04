const agents = [
  "AI CEO",
  "Finance",
  "Hiring",
  "Marketing",
  "Legal",
  "Sales",
  "Investor",
  "Research",
  "Product",
  "Analytics",
];

export default function AgentGrid() {
  return (
    <div className="bg-slate-900 rounded-2xl p-6">
      <h2 className="text-2xl text-white font-bold mb-6">
        🤖 AI Agents
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
        {agents.map((agent) => (
          <div
            key={agent}
            className="bg-slate-800 hover:bg-cyan-500 transition rounded-xl p-6 cursor-pointer text-center text-white font-semibold"
          >
            {agent}
          </div>
        ))}
      </div>
    </div>
  );
}