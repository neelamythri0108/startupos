import CEOChat from "../components/chat/CEOChat";

export default function CEOModule() {
  return (
    <div className="min-h-screen bg-black text-white p-6">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold">🤖 AI CEO</h1>
        <p className="text-gray-400">
          Your startup decision-making assistant
        </p>
      </div>

      {/* Chat */}
      <CEOChat />

    </div>
  );
}