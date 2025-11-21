import { useState } from "react";
import {
  Home,
  Utensils,
  ClipboardList,
  BarChart2,
  LogOut,
  ChevronLeft,
  ChevronRight,
  QrCode,
} from "lucide-react";

export default function Leftbar({ logout, onSelect, activePage }) {
  const [collapsed, setCollapsed] = useState(false);

  const items = [
    { icon: <Home size={20} />, label: "Dashboard" },
    { icon: <Utensils size={20} />, label: "Menu" },
    { icon: <ClipboardList size={20} />, label: "Orders" },
    { icon: <QrCode size={20} />, label: "QR Code" },
  ];

  return (
    <div
      className={`h-screen sticky top-0 bg-[#111] border border-gray-700 text-white flex flex-col justify-between transition-all duration-300 ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      <div>
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          {!collapsed && (
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              TableServe
            </h1>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-2 rounded hover:bg-gray-800 transition"
          >
            {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>
        </div>

        <nav className="mt-6 flex flex-col gap-2 px-4">
          {items.map((item) => (
            <LeftbarItem
              key={item.label}
              icon={item.icon}
              label={item.label}
              collapsed={collapsed}
              active={activePage === item.label}
              onClick={() => onSelect(item.label)}
            />
          ))}
          <LeftbarItem
            icon={<LogOut size={20} />}
            label="Logout"
            collapsed={collapsed}
            onClick={logout}
          />
        </nav>
      </div>

      <div className="p-4 border-t border-gray-700">
        {!collapsed ? (
          <div className="text-center text-sm">
            <p className="text-gray-400">TableServe Pro</p>
            <p className="text-[#D4AF37] font-semibold">Premium Edition</p>
          </div>
        ) : (
          <div className="text-center text-[#D4AF37] text-xs">Pro</div>
        )}
      </div>
    </div>
  );
}

function LeftbarItem({ icon, label, collapsed, active, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-2 cursor-pointer rounded-md transition-colors duration-200 
        ${
          active
            ? "bg-[#D4AF37] text-black font-medium"
            : "hover:bg-gray-800 text-gray-200"
        }`}
    >
      {icon}
      {!collapsed && <span>{label}</span>}
    </div>
  );
}
