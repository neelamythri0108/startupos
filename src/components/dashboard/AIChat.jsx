import { useState } from "react";

export default function AIChat() {
  const [message, setMessage] = useState("");

  return (
    <div className="bg-slate-900 rounded-2xl p-6">
      <h2 className="text-2xl font-bold text-white mb-4">
        🤖 AI CEO Assistant
      </h2>

      <div className="bg-slate-800 rounded-xl p-5 h-64 overflow-y-auto text-gray-300 mb-4">
        Welcome Founder 👋

        <br />
        <br />

        Ask me anything about your startup.

        <br />

        I can help with Finance, Hiring, Marketing, Legal and Business Strategy.
      </div>

      <div className="flex gap-3">
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask your AI CEO..."
          className="flex-1 bg-slate-800 rounded-xl px-4 py-3 text-white outline-none"
        />

        <button className="bg-cyan-500 px-6 rounded-xl text-white font-semibold hover:bg-cyan-400">
          Send
        </button>
      </div>
    </div>
  );
}