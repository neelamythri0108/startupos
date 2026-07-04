import { useState } from "react";
import { askMarketing } from "../../services/marketingAgent";

export default function MarketingChat() {
  const [msg, setMsg] = useState("");
  const [chat, setChat] = useState([]);

  const send = async () => {
    if (!msg) return;

    const user = { role: "user", text: msg };
    setChat([...chat, user]);

    const res = await askMarketing(msg);

    setChat((prev) => [...prev, { role: "ai", text: res }]);
    setMsg("");
  };

  return (
    <div className="bg-gray-900 p-4 rounded-xl">
      <div className="h-64 overflow-y-auto mb-3">
        {chat.map((c, i) => (
          <p key={i} className={c.role === "user" ? "text-blue-400" : "text-green-400"}>
            {c.text}
          </p>
        ))}
      </div>

      <input
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
        className="w-full p-2 bg-black border"
        placeholder="Ask marketing AI..."
      />

      <button onClick={send} className="mt-2 bg-pink-600 px-4 py-2 rounded">
        Send
      </button>
    </div>
  );
}