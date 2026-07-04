import { useState } from "react";
import { askMarketing } from "../../services/marketingAgent";

export default function ContentCalendar() {
  const [topic, setTopic] = useState("");
  const [out, setOut] = useState("");

  const generate = async () => {
    const res = await askMarketing(
      `Create a 30-day social media content calendar for: ${topic}`
    );
    setOut(res);
  };

  return (
    <div className="p-4 bg-gray-900 rounded-xl">
      <input className="w-full p-2 bg-black border" onChange={(e) => setTopic(e.target.value)} />
      <button onClick={generate} className="mt-2 bg-yellow-600 px-4 py-2">
        Generate
      </button>

      <p className="text-green-200 mt-3 whitespace-pre-line">{out}</p>
    </div>
  );
}