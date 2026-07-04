import { useParams } from "react-router-dom";

export default function AgentPage() {
  const { agent } = useParams();

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <h1 className="text-4xl font-bold capitalize mb-4">
        🤖 {agent} Agent
      </h1>

      <p className="text-gray-400 mb-6">
        Your AI {agent} assistant is ready to help.
      </p>

      <textarea
        className="w-full h-40 bg-slate-900 rounded-xl p-4 outline-none"
        placeholder={`Ask the ${agent} agent anything...`}
      />

      <button className="mt-5 bg-cyan-500 px-6 py-3 rounded-xl font-semibold hover:bg-cyan-400">
        Run AI
      </button>

      <div className="mt-8 bg-slate-900 rounded-xl p-6">
        AI response will appear here...
      </div>
    </div>
  );
}