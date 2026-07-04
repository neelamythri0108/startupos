import { useNavigate } from "react-router-dom";

export default function QuickActions() {
  const navigate = useNavigate();

  return (
    <div className="bg-slate-900 rounded-2xl p-6">
      <h2 className="text-2xl font-bold text-white mb-5">
        ⚡ Quick Actions
      </h2>

      <div className="grid grid-cols-2 gap-4">

        <button
          onClick={() => navigate("/finance")}
          className="bg-green-600 hover:bg-green-500 p-4 rounded-xl text-white font-semibold"
        >
          💰 Finance Analysis
        </button>

        <button
          onClick={() => navigate("/marketing")}
          className="bg-pink-600 hover:bg-pink-500 p-4 rounded-xl text-white font-semibold"
        >
          📢 Marketing Campaign
        </button>

        <button
          onClick={() => navigate("/hiring")}
          className="bg-blue-600 hover:bg-blue-500 p-4 rounded-xl text-white font-semibold"
        >
          👨‍💼 Hire Employee
        </button>

        <button
          onClick={() => navigate("/legal")}
          className="bg-purple-600 hover:bg-purple-500 p-4 rounded-xl text-white font-semibold"
        >
          ⚖️ Generate NDA
        </button>

      </div>
    </div>
  );
}