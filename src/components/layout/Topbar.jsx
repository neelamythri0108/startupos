export default function Topbar() {
  return (
    <div className="flex justify-between items-center bg-slate-900 border-b border-slate-800 p-5">
      <div>
        <h1 className="text-2xl font-bold text-white">
          Welcome Founder 🚀
        </h1>
        <p className="text-gray-400">
          Your AI CEO is ready.
        </p>
      </div>

      <div className="bg-cyan-500 text-white px-4 py-2 rounded-xl font-semibold">
        Startup Health: 92%
      </div>
    </div>
  );
}