import { Link } from 'react-router-dom';
import { Monitor, ShieldAlert, Users, Settings, LayoutDashboard } from 'lucide-react';

export default function Layout({ children }) {
  return (
    <div className="flex h-screen bg-[#F5F5F7] text-[#1D1D1F] font-sans">
      
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-[#D2D2D7] flex flex-col hidden md:flex">
        <div className="p-6 border-b border-[#D2D2D7]">
          <h1 className="text-xl font-semibold tracking-tight">AI Exam Monitor</h1>
          <p className="text-xs text-gray-500 mt-1">Invigilator Portal</p>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <Link to="/" className="flex items-center gap-3 px-3 py-2 bg-[#F5F5F7] rounded-lg font-medium text-sm">
            <LayoutDashboard size={18} />
            Dashboard
          </Link>
          <Link to="/exams" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-[#F5F5F7] rounded-lg font-medium text-sm transition-colors">
            <Monitor size={18} />
            Examinations
          </Link>
          <Link to="/alerts" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-[#F5F5F7] rounded-lg font-medium text-sm transition-colors">
            <ShieldAlert size={18} />
            Alerts
          </Link>
          <Link to="/learners" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-[#F5F5F7] rounded-lg font-medium text-sm transition-colors">
            <Users size={18} />
            Learners
          </Link>
        </nav>

        <div className="p-4 border-t border-[#D2D2D7]">
          <Link to="/settings" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-[#F5F5F7] rounded-lg font-medium text-sm transition-colors">
            <Settings size={18} />
            Settings
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-[#D2D2D7] flex items-center justify-between px-8">
          <h2 className="text-lg font-semibold">Live Monitoring</h2>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              <span className="text-sm font-medium text-gray-600">System Online</span>
            </div>
            <div className="h-8 w-8 rounded-full bg-[#1D1D1F] text-white flex items-center justify-center font-bold text-xs">
              MC
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-8">
          {children}
        </main>

        {/* Footer */}
        <footer className="h-10 bg-white border-t border-[#D2D2D7] flex items-center justify-center text-xs text-gray-500">
          Project created by Mr Charles
        </footer>
      </div>
    </div>
  );
}