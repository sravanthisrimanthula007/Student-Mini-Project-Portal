import { LayoutDashboard, ClipboardList } from "lucide-react";

function Sidebar() {
  return (
    <div className="w-64 bg-gray-900 border-r border-gray-800 min-h-screen p-6">
      <h2 className="text-2xl font-bold text-cyan-400 mb-10">
        Task Portal
      </h2>

      <div className="space-y-4">
        <div className="flex items-center gap-3 text-white bg-cyan-500 p-3 rounded-lg">
          <LayoutDashboard size={20} />
          Dashboard
        </div>

        <div className="flex items-center gap-3 text-gray-400 hover:text-white hover:bg-gray-800 p-3 rounded-lg cursor-pointer transition">
          <ClipboardList size={20} />
          Tasks
        </div>
      </div>
    </div>
  );
}

export default Sidebar;