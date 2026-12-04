import { Camera, AlertCircle, Users } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="space-y-6">
      
      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-[#D2D2D7] shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-gray-500">Camera Status</h3>
            <Camera className="text-gray-400" size={20} />
          </div>
          <p className="text-2xl font-semibold mt-2">Connected</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-[#D2D2D7] shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-gray-500">Learners Detected</h3>
            <Users className="text-gray-400" size={20} />
          </div>
          <p className="text-2xl font-semibold mt-2">1</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-[#D2D2D7] shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-gray-500">Active Alerts</h3>
            <AlertCircle className="text-gray-400" size={20} />
          </div>
          <p className="text-2xl font-semibold mt-2">0</p>
        </div>
      </div>

      {/* Camera Feed Placeholder */}
      <div className="bg-white p-6 rounded-2xl border border-[#D2D2D7] shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Live Camera Feed</h3>
          <span className="px-3 py-1 bg-red-100 text-red-600 text-xs font-semibold rounded-full">LIVE</span>
        </div>
        <div className="w-full aspect-video bg-gray-100 rounded-xl flex items-center justify-center border border-gray-200">
          <p className="text-gray-400 text-sm">Camera feed will appear here</p>
        </div>
      </div>

    </div>
  );
}