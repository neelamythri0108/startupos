import { useState } from "react";
import { askCEO } from "../../services/ceoAgent";

export default function CEOChat() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!message.trim()) return;

    const userMessage = { role: "user", content: message };
    setChat((prev) => [...prev, userMessage]);

    setMessage("");
    setLoading(true);

    const response = await askCEO(message);

    const aiMessage = { role: "ai", content: response };
    setChat((prev) => [...prev, aiMessage]);

    setLoading(false);
  };

  return (
    <div className="flex flex-col h-[80vh] bg-gray-900 text-white rounded-xl p-4">
      
      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto space-y-3">
        {chat.map((msg, index) => (
          <div
            key={index}
            className={`p-3 rounded-lg max-w-[75%] ${
              msg.role === "user"
                ? "bg-blue-600 ml-auto"
                : "bg-gray-700"
            }`}
          >
            {msg.content}
          </div>
        ))}

        {loading && (
          <div className="text-gray-400">AI is thinking...</div>
        )}
      </div>

      {/* Input Box */}
      <div className="flex gap-2 mt-3">
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask your AI CEO..."
          className="flex-1 p-2 rounded bg-gray-800 border border-gray-700"
        />

        <button
          onClick={handleSend}
          className="bg-green-600 px-4 py-2 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}