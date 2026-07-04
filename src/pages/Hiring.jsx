import HiringChat from "../components/hiring/HiringChat";

export default function Hiring() {
  return (
    <div className="min-h-screen bg-black text-white p-6">

      <h1 className="text-3xl font-bold mb-6">
        👥 Hiring Agent
      </h1>

      <HiringChat />

    </div>
  );
}