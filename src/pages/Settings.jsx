export default function Settings() {
  return (
    <div className="p-8 text-white">

      <h1 className="text-3xl font-bold mb-6">
        ⚙️ Settings
      </h1>

      <div className="bg-gray-900 rounded-xl p-6 mb-6">

        <h2 className="text-xl font-semibold mb-4">
          Founder Profile
        </h2>

        <p><strong>Name:</strong> Founder</p>
        <p><strong>Startup:</strong> StartupOS</p>
        <p><strong>Role:</strong> CEO</p>

      </div>

      <div className="bg-gray-900 rounded-xl p-6 mb-6">

        <h2 className="text-xl font-semibold mb-4">
          AI Configuration
        </h2>

        <p>Model : OpenRouter Auto</p>
        <p>Status : 🟢 Connected</p>

      </div>

      <div className="bg-gray-900 rounded-xl p-6 mb-6">

        <h2 className="text-xl font-semibold mb-4">
          Notifications
        </h2>

        <p>✅ AI Alerts Enabled</p>
        <p>✅ Startup Reports Enabled</p>

      </div>

      <button className="bg-red-600 px-6 py-3 rounded-lg">
        Logout
      </button>

    </div>
  );
}