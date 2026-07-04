import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Bot,
  DollarSign,
  Users,
  Megaphone,
  Scale,
  Settings,
} from "lucide-react";

const items = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { name: "AI CEO", icon: Bot, path: "/ceo" },
  { name: "Finance", icon: DollarSign, path: "/finance" },
  { name: "Hiring", icon: Users, path: "/hiring" },
  { name: "Marketing", icon: Megaphone, path: "/marketing" },
  { name: "Legal", icon: Scale, path: "/legal" },
  { name: "Settings", icon: Settings, path: "/settings" },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <div className="w-64 min-h-screen bg-slate-900 border-r border-slate-800">
      <div className="p-6 text-2xl font-bold text-cyan-400">
        StartupOS
      </div>

      <nav className="px-4 space-y-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 p-3 rounded-xl transition ${
                location.pathname === item.path
                  ? "bg-cyan-500 text-white"
                  : "text-gray-300 hover:bg-slate-800"
              }`}
            >
              <Icon size={20} />
              {item.name}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}