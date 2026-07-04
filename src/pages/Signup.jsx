import { useState } from "react";
import { signUp } from "../services/auth";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [startup, setStartup] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSignup(e) {
  e.preventDefault();

  const { data, error } = await signUp(email, password);

  console.log("Signup data:", data);
  console.log("Signup error:", error);

  if (error) {
    alert(error.message);
    return;
  }

  alert("Signup successful!");
  navigate("/login");
}

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">
      <form
        onSubmit={handleSignup}
        className="bg-slate-900 w-full max-w-md p-8 rounded-2xl shadow-xl"
      >
        <h1 className="text-3xl font-bold text-white text-center mb-6">
          Create Your StartupOS Account
        </h1>

        <input
          type="text"
          placeholder="Founder Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 mb-4 rounded-lg bg-slate-800 text-white outline-none"
        />

        <input
          type="text"
          placeholder="Startup Name"
          value={startup}
          onChange={(e) => setStartup(e.target.value)}
          className="w-full p-3 mb-4 rounded-lg bg-slate-800 text-white outline-none"
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 mb-4 rounded-lg bg-slate-800 text-white outline-none"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 mb-6 rounded-lg bg-slate-800 text-white outline-none"
        />

        <button
          type="submit"
          className="w-full bg-cyan-500 hover:bg-cyan-400 transition py-3 rounded-lg text-white font-semibold"
        >
          Create Account
        </button>

        <p className="text-center text-gray-400 mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-cyan-400 hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}