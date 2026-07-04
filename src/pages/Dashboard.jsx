import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import StatsCards from "../components/dashboard/StatsCards";
import QuickActions from "../components/dashboard/QuickActions";
import AgentGrid from "../components/dashboard/AgentGrid";
import AIChat from "../components/dashboard/AIChat";

export default function Dashboard() {
  return (
    <div className="flex bg-gray-950 min-h-screen text-white">
      <Sidebar />

      <div className="flex-1">
        <Topbar />

        <div className="p-6 space-y-6">
          <StatsCards />
          <AIChat />
          <QuickActions />
          <AgentGrid />
        </div>
      </div>
    </div>
  );
}