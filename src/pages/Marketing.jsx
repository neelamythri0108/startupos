import { useState } from "react";
import { askMarketing } from "../services/marketingAgent";

export default function Marketing() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const generate = async (type) => {
    if (!input) return;

    setLoading(true);
    setOutput("");

    let prompt = "";

    if (type === "caption") {
      prompt = `Write viral Instagram captions for: ${input}`;
    } 
    else if (type === "ideas") {
      prompt = `Give Instagram post ideas for: ${input}`;
    } 
    else if (type === "linkedin") {
      prompt = `Write a professional LinkedIn post about: ${input}`;
    } 
    else if (type === "reels") {
      prompt = `Give viral Instagram reel ideas for: ${input}`;
    } 
    else if (type === "calendar") {
      prompt = `Create a 30-day content calendar for: ${input}`;
    }

    const res = await askMarketing(prompt);
    setOutput(res);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">

      <h1 className="text-3xl font-bold mb-6">
        📣 Marketing Agent
      </h1>

      {/* INPUT */}
      <input
        className="w-full p-3 bg-gray-900 rounded mb-4"
        placeholder="Enter your startup / product idea..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      {/* BUTTONS */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">

        <button onClick={() => generate("caption")} className="bg-pink-600 p-2 rounded">
          Caption
        </button>

        <button onClick={() => generate("ideas")} className="bg-blue-600 p-2 rounded">
          Post Ideas
        </button>

        <button onClick={() => generate("linkedin")} className="bg-sky-600 p-2 rounded">
          LinkedIn
        </button>

        <button onClick={() => generate("reels")} className="bg-purple-600 p-2 rounded">
          Reels
        </button>

        <button onClick={() => generate("calendar")} className="bg-yellow-600 p-2 rounded">
          30-Day Plan
        </button>

      </div>

      {/* OUTPUT */}
      <div className="bg-gray-900 p-4 rounded min-h-[200px] whitespace-pre-line">
        {loading ? "Generating..." : output}
      </div>

    </div>
  );
}