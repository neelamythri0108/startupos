import {
  Briefcase,
  DollarSign,
  Users,
  Megaphone,
  Scale,
  BarChart3,
} from "lucide-react";

const features = [
  {
    icon: <Briefcase size={35} />,
    title: "AI CEO",
    desc: "Plans your startup roadmap, prioritizes tasks, and helps make smarter business decisions.",
  },
  {
    icon: <DollarSign size={35} />,
    title: "Finance Agent",
    desc: "Tracks expenses, forecasts revenue, and provides financial insights.",
  },
  {
    icon: <Users size={35} />,
    title: "Hiring Agent",
    desc: "Screens resumes, manages interviews, and recommends the best candidates.",
  },
  {
    icon: <Megaphone size={35} />,
    title: "Marketing Agent",
    desc: "Creates campaigns, social media content, and growth strategies.",
  },
  {
    icon: <Scale size={35} />,
    title: "Legal Agent",
    desc: "Drafts contracts, checks compliance, and answers legal questions.",
  },
  {
    icon: <BarChart3 size={35} />,
    title: "Analytics Agent",
    desc: "Monitors KPIs, growth, and startup performance in real time.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="bg-slate-950 text-white py-24 px-8"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-4">
          Everything a Founder Needs
        </h2>

        <p className="text-gray-400 text-center mb-16">
          Six intelligent AI agents working together to run your startup.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {features.map((item, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-cyan-400 transition duration-300"
            >
              <div className="text-cyan-400 mb-5">{item.icon}</div>

              <h3 className="text-2xl font-semibold mb-3">
                {item.title}
              </h3>

              <p className="text-gray-400">
                {item.desc}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}