import { useState } from "react";
import { askMarketing } from "../../services/marketingAgent";

export default function PostIdeas() {
  const [topic, setTopic] = useState("");
  const [res, setRes] = useState("");

  const generate = async () => {
    const output = await askMarketing(`Give Instagram post ideas for: ${topic}`);
    setRes(output);
  };

  return (
    <div className="p-4 bg-gray-900 rounded-xl">
      <input className="w-full p-2 bg-black border" onChange={(e) => setTopic(e.target.value)} />
      <button onClick={generate} className="mt-2 bg-blue-600 px-4 py-2">Generate</button>
      <p className="text-white mt-3 whitespace-pre-line">{res}</p>
    </div>
  );
}