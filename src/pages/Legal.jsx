import LegalChat from "../components/legal/LegalChat";

export default function Legal() {
  return (
    <div className="min-h-screen bg-black text-white p-8">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold">
          ⚖️ Legal Agent
        </h1>

        <p className="text-gray-400 mt-2 max-w-3xl">
          AI-powered legal assistance for startups. Generate offer letters,
          verify employee documents, understand employment policies, and get
          startup legal guidance—all in one place.
        </p>
      </div>

      {/* Feature Cards */}
      <div className="grid md:grid-cols-4 gap-4 mb-8">

        <div className="bg-gray-900 rounded-xl p-4">
          <h3 className="font-semibold text-lg">⚖️ Legal Advisor</h3>
          <p className="text-gray-400 text-sm mt-2">
            Startup registration, compliance, contracts and legal guidance.
          </p>
        </div>

        <div className="bg-gray-900 rounded-xl p-4">
          <h3 className="font-semibold text-lg">📄 Document Checker</h3>
          <p className="text-gray-400 text-sm mt-2">
            Verify employee documents and identify missing records.
          </p>
        </div>

        <div className="bg-gray-900 rounded-xl p-4">
          <h3 className="font-semibold text-lg">📝 Offer Letters</h3>
          <p className="text-gray-400 text-sm mt-2">
            Generate professional offer letters instantly.
          </p>
        </div>

        <div className="bg-gray-900 rounded-xl p-4">
          <h3 className="font-semibold text-lg">📚 HR Policies</h3>
          <p className="text-gray-400 text-sm mt-2">
            Get guidance on leave, NDA, notice period and workplace policies.
          </p>
        </div>

      </div>

      {/* Main Legal Module */}
      <LegalChat />

      {/* Disclaimer */}
      <div className="mt-8 bg-yellow-900/20 border border-yellow-600 rounded-xl p-4">
        <h3 className="font-semibold text-yellow-400">
          ⚠️ Disclaimer
        </h3>

        <p className="text-gray-300 mt-2 text-sm">
          This AI provides general legal guidance for educational and
          productivity purposes. It does not replace professional legal advice.
          Always consult a qualified lawyer before making legal decisions.
        </p>
      </div>

    </div>
  );
}