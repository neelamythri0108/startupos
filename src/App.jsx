import { Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import AgentPage from "./pages/AgentPage";
import Chat from "./pages/Chat"
import CEOModule from "./pages/CEOModule";
import Finance from "./pages/Finance";
import Marketing from "./pages/Marketing";
import Hiring from "./pages/Hiring";
import Legal from "./pages/Legal";
import Settings from "./pages/Settings";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/agent/:agent" element={<AgentPage />} />
      <Route path="/chat" element={<Chat />} />
      <Route path="ceo" element={<CEOModule />} />
      <Route path="/finance" element={<Finance />} />
<Route path="/marketing" element={<Marketing />} />
<Route path="/hiring" element={<Hiring />} />
<Route path="/legal" element={<Legal />} />
<Route path="/settings" element={<Settings />} />
    </Routes>
  );
}

export default App;