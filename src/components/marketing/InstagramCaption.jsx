import { useState } from "react";
import { askMarketing } from "../../services/marketingAgent";

export default function InstagramCaption() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const generate = async () => {
    const res = await askMarketing(`Write viral Instagram captions for: ${input}`);
    setOutput(res);
  };

  return (
    <div className="p-4 bg-gray-900 rounded-xl">
      <input
        className="w-full p-2 bg-black border"
        placeholder="Enter topic..."
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={generate} className="mt-2 bg-pink-600 px-4 py-2">
        Generate
      </button>

      <p className="mt-3 text-green-400 whitespace-pre-line">{output}</p>
    </div>
  );
}