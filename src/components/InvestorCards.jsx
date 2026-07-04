import { FaStar, FaBuilding } from "react-icons/fa";

export default function InvestorCards({ industry, fundingGoal }) {
  const investors = [
    {
      name: "Peak XV Partners",
      stage: "Seed / Series A",
      ticket: "₹1Cr - ₹25Cr",
      match: "98%",
      reason: "Strong focus on AI and SaaS startups.",
    },
    {
      name: "Accel",
      stage: "Seed",
      ticket: "₹50L - ₹15Cr",
      match: "95%",
      reason: "Backs high-growth technology startups.",
    },
    {
      name: "Blume Ventures",
      stage: "Pre-Seed",
      ticket: "₹25L - ₹5Cr",
      match: "93%",
      reason: "Excellent for first-time founders.",
    },
    {
      name: "100X.VC",
      stage: "Pre-Seed",
      ticket: "₹25L - ₹2Cr",
      match: "91%",
      reason: "Invests early with fast decisions.",
    },
    {
      name: "Y Combinator",
      stage: "Global Seed",
      ticket: "$500K",
      match: "96%",
      reason: "Ideal for scalable startups.",
    },
    {
      name: "Nexus Venture Partners",
      stage: "Seed",
      ticket: "₹1Cr - ₹20Cr",
      match: "90%",
      reason: "Strong enterprise and AI portfolio.",
    },
  ];

  return (
    <div className="bg-slate-900 rounded-2xl p-6 mt-8">

      <div className="flex justify-between items-center mb-6">

        <div>
          <h2 className="text-2xl font-bold text-white">
            Suggested Investors
          </h2>

          <p className="text-gray-400 mt-1">
            Based on your startup profile
          </p>
        </div>

        <div className="bg-cyan-600 px-4 py-2 rounded-lg">
          Funding Goal: ₹{Number(fundingGoal).toLocaleString()}
        </div>

      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">

        {investors.map((investor) => (

          <div
            key={investor.name}
            className="bg-slate-800 rounded-xl p-5 border border-slate-700 hover:border-cyan-500 transition"
          >

            <div className="flex justify-between">

              <FaBuilding size={28} />

              <div className="bg-green-600 px-3 py-1 rounded-full text-sm">
                {investor.match}
              </div>

            </div>

            <h3 className="text-xl font-bold mt-4">
              {investor.name}
            </h3>

            <p className="text-gray-400 mt-2">
              {investor.stage}
            </p>

            <p className="mt-2">
              💰 {investor.ticket}
            </p>

            <p className="mt-4 text-gray-300">
              {investor.reason}
            </p>

            <div className="flex items-center gap-2 mt-5 text-yellow-400">

              <FaStar />

              <span>AI Match Score: {investor.match}</span>

            </div>

            <button className="mt-5 w-full bg-cyan-600 hover:bg-cyan-500 py-2 rounded-lg font-semibold">
              View Details
            </button>

          </div>

        ))}

      </div>

      <div className="mt-8 bg-slate-800 rounded-xl p-5">

        <h3 className="text-xl font-bold mb-3">
          AI Recommendation
        </h3>

        <p className="text-gray-300">
          Based on the <span className="text-cyan-400">{industry}</span> industry
          and a funding requirement of{" "}
          <span className="text-green-400">
            ₹{Number(fundingGoal).toLocaleString()}
          </span>,
          your startup is most suitable for early-stage venture capital firms
          specializing in technology and AI startups.
        </p>

      </div>

    </div>
  );
}