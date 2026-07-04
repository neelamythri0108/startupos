import { useState } from "react";
import { askLegal } from "../../services/legalAgent";

export default function LegalChat() {
  const [mode, setMode] = useState("advisor");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const placeholders = {
    advisor:
      "Example: What legal documents are required to register an AI startup in India?",
    documents:
      "Paste employee details and submitted documents here...",
    offer:
      `Example:
Candidate Name: Rahul Sharma
Company Name: StartupOS
Role: AI Engineer
Salary: ₹10 LPA
Joining Date: 15 August 2026
Work Mode: Hybrid`,
    policy:
      "Ask about leave policy, NDA, notice period, work from home policy..."
  };

  const handleGenerate = async () => {
    if (!input.trim()) return;

    setLoading(true);
    setOutput("");

    const result = await askLegal(input, mode);

    setOutput(result);
    setLoading(false);
  };

  return (
    <div className="bg-gray-900 rounded-xl p-6">

      <h2 className="text-2xl font-bold mb-4">
        ⚖️ AI Legal Agent
      </h2>

      {/* Mode Buttons */}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">

        <button
          onClick={() => setMode("advisor")}
          className={`p-2 rounded ${
            mode === "advisor"
              ? "bg-red-600"
              : "bg-gray-800"
          }`}
        >
          ⚖️ Legal Advice
        </button>

        <button
          onClick={() => setMode("documents")}
          className={`p-2 rounded ${
            mode === "documents"
              ? "bg-red-600"
              : "bg-gray-800"
          }`}
        >
          📄 Verify Documents
        </button>

        <button
          onClick={() => setMode("offer")}
          className={`p-2 rounded ${
            mode === "offer"
              ? "bg-red-600"
              : "bg-gray-800"
          }`}
        >
          📝 Offer Letter
        </button>

        <button
          onClick={() => setMode("policy")}
          className={`p-2 rounded ${
            mode === "policy"
              ? "bg-red-600"
              : "bg-gray-800"
          }`}
        >
          📚 Employment Policy
        </button>

      </div>

      {/* Input */}

      <textarea
        rows={10}
        className="w-full bg-black border border-gray-700 rounded-lg p-3 mb-4"
        placeholder={placeholders[mode]}
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      {/* Generate */}

      <button
        onClick={handleGenerate}
        disabled={loading}
        className="bg-red-600 hover:bg-red-700 px-6 py-2 rounded-lg"
      >
        {loading ? "Generating..." : "Generate"}
      </button>

      {/* Output */}

      <div className="mt-6 bg-black rounded-lg border border-gray-700 p-4 min-h-[250px] whitespace-pre-wrap">
        {output || "Generated response will appear here..."}
      </div>

    </div>
  );
}