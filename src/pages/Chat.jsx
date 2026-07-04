import CEOChat from "../components/chat/CEOChat";

export default function Chat() {
  return (
    <div className="min-h-screen bg-black text-white p-6">
      
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-2xl font-bold">AI CEO Chat</h1>
        <p className="text-gray-400 text-sm">
          Talk to your AI startup CEO
        </p>
      </div>

      {/* Chat Component */}
      <CEOChat />
    </div>
  );
}