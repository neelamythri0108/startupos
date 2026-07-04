import { useState } from "react";
import { askHiring } from "../../services/hiringAgent";

export default function HiringChat() {
  const [mode, setMode] = useState("team");
  const [msg, setMsg] = useState("");
  const [out, setOut] = useState("");
  const [loading, setLoading] = useState(false);

  const [fileName, setFileName] = useState("");
  const [resumeText, setResumeText] = useState("");

  const handleResumeUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setFileName(file.name);

    const reader = new FileReader();

    reader.onload = (event) => {
      const text = event.target.result;
      setResumeText(text);
      setMsg(text);
    };

    reader.readAsText(file);
  };

  const handleGenerate = async () => {
    if (!msg.trim()) return;

    setLoading(true);
    setOut("Generating...");

    const result = await askHiring(msg, mode);

    setOut(result);
    setLoading(false);
  };

  const downloadReport = () => {
    if (!out) return;

    const blob = new Blob([out], {
      type: "text/plain",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "Hiring_Report.txt";
    a.click();

    URL.revokeObjectURL(url);
  };

  const placeholders = {
    team:
      "Describe your startup (Example: AI startup with 10 employees)...",

    resume:
      "Upload a .txt resume or paste resume content here...",

    interview:
      "Enter the job role (Example: Frontend Developer, AI Engineer, Data Analyst)...",
  };

  return (
    <div className="bg-gray-900 rounded-xl p-6">

      <h2 className="text-3xl font-bold mb-5">
        👥 AI Hiring Agent
      </h2>

      {/* Mode Buttons */}

      <div className="grid grid-cols-3 gap-3 mb-5">

        <button
          onClick={() => {
            setMode("team");
            setMsg("");
            setOut("");
          }}
          className={`p-3 rounded-lg ${
            mode === "team"
              ? "bg-green-600"
              : "bg-gray-800"
          }`}
        >
          👥 Team Builder
        </button>

        <button
          onClick={() => {
            setMode("resume");
            setMsg("");
            setOut("");
          }}
          className={`p-3 rounded-lg ${
            mode === "resume"
              ? "bg-blue-600"
              : "bg-gray-800"
          }`}
        >
          📄 Resume Screening
        </button>

        <button
          onClick={() => {
            setMode("interview");
            setMsg("");
            setOut("");
          }}
          className={`p-3 rounded-lg ${
            mode === "interview"
              ? "bg-purple-600"
              : "bg-gray-800"
          }`}
        >
          🎤 Interview Questions
        </button>

      </div>

      {mode === "resume" && (
        <div className="mb-5">

          <label className="block mb-2 text-gray-300">
            Upload Resume (.txt)
          </label>

          <input
            type="file"
            accept=".txt"
            onChange={handleResumeUpload}
            className="w-full"
          />

          {fileName && (
            <p className="text-green-400 mt-2">
              ✅ Uploaded: {fileName}
            </p>
          )}

        </div>
      )}

      <textarea
        rows={10}
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
        placeholder={placeholders[mode]}
        className="w-full bg-black border border-gray-700 rounded-lg p-4 text-white"
      />

      <div className="flex gap-4 mt-4">

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded-lg"
        >
          {loading ? "Generating..." : "Generate"}
        </button>

        <button
          onClick={downloadReport}
          className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg"
        >
          Download Report
        </button>

      </div>

      <div className="mt-6 bg-black rounded-lg border border-gray-700 p-5 min-h-[300px] whitespace-pre-wrap">
        {out || "AI response will appear here..."}
      </div>
      </div>
  );
}