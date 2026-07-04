import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-8">

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >

            <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full px-4 py-2 mb-6">
              <Sparkles size={18} />
              <span className="text-cyan-400">
                AI Powered Startup Management
              </span>
            </div>

            <h1 className="text-6xl font-extrabold leading-tight mb-6">
              Run Your Startup
              <br />
              with an
              <span className="text-cyan-400"> AI CEO</span>
            </h1>

            <TypeAnimation
              sequence={[
                "Plan your business automatically.",
                2000,
                "Hire smarter with AI.",
                2000,
                "Manage finance effortlessly.",
                2000,
                "Launch marketing campaigns.",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="text-2xl text-gray-300"
            />

            <p className="text-gray-400 mt-8 text-lg leading-8 max-w-xl">
              Autonomous Startup OS brings Finance, Hiring, Marketing,
              Legal and Analytics agents together under one AI CEO that
              helps founders make smarter decisions.
            </p>

            <div className="flex gap-5 mt-10">

              <Link
                to="/signup"
                className="bg-cyan-500 hover:bg-cyan-400 transition px-8 py-4 rounded-xl font-semibold flex items-center gap-2"
              >
                Get Started
                <ArrowRight size={20} />
              </Link>

              <Link
                to="/login"
                className="border border-slate-700 hover:border-cyan-400 transition px-8 py-4 rounded-xl"
              >
                Login
              </Link>

            </div>

          </motion.div>

        </div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 w-[420px] shadow-2xl">

            <h2 className="text-2xl font-bold mb-6">
              AI CEO Dashboard
            </h2>

            <div className="space-y-5">

              <div className="bg-slate-800 rounded-xl p-4">
                🚀 Startup Health Score
                <div className="text-cyan-400 text-3xl font-bold mt-2">
                  94%
                </div>
              </div>

              <div className="bg-slate-800 rounded-xl p-4">
                💰 Finance Agent
              </div>

              <div className="bg-slate-800 rounded-xl p-4">
                👥 Hiring Agent
              </div>

              <div className="bg-slate-800 rounded-xl p-4">
                📈 Marketing Agent
              </div>

              <div className="bg-slate-800 rounded-xl p-4">
                ⚖️ Legal Agent
              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}