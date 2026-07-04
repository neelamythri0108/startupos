import { useState } from "react";
import { askMarketing } from "../../services/marketingAgent";

export default function ReelIdeas() {
  const [topic, setTopic] = useState("");
  const [out, setOut] = useState("");

  const generate = async () => {
    const res = await askMarketing(`Give viral Instagram reel ideas for: ${topic}`);
    setOut(res);
  };

  return (
    <div className="p-4 bg-gray-900 rounded-xl">
      <input className="w-full p-2 bg-black border" onChange={(e) => setTopic(e.target.value)} />
      <button onClick={generate} className="mt-2 bg-purple-600 px-4 py-2">Generate</button>
      <p className="mt-3 text-white whitespace-pre-line">{out}</p>
    </div>
  );
}