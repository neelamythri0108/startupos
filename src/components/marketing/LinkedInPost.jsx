import { useState } from "react";
import { askMarketing } from "../../services/marketingAgent";

export default function LinkedInPost() {
  const [topic, setTopic] = useState("");
  const [out, setOut] = useState("");

  const generate = async () => {
    const res = await askMarketing(`Write a professional LinkedIn post about: ${topic}`);
    setOut(res);
  };

  return (
    <div className="p-4 bg-gray-900 rounded-xl">
      <input className="w-full p-2 bg-black border" onChange={(e) => setTopic(e.target.value)} />
      <button onClick={generate} className="mt-2 bg-blue-500 px-4 py-2">Generate</button>
      <p className="text-green-300 whitespace-pre-line mt-3">{out}</p>
    </div>
  );
}