import React from 'react';
import { SensaiLogo } from '@/components/ui/sensai-logo';
import { Activity, LayoutDashboard, Map, LogOut } from 'lucide-react';
import { useStore } from '@/store/useStore';

export function Sidebar() {
  return (
    <div className="w-64 h-screen sticky top-0 bg-white/[0.03] backdrop-blur-xl border-r border-white/10 flex flex-col pt-6 pb-6 shadow-[20px_0_50px_rgba(9,44,92,0.5)] z-40">
      {/* Logo Section */}
      <div className="flex items-center gap-3 px-6 mb-12">
        <div className="relative flex items-center justify-center">
          <SensaiLogo size={32} className="filter drop-shadow-[0_0_8px_rgba(255,204,0,0.3)]" />
        </div>
        <span className="text-[#ffcc00] font-black text-xl tracking-tight">SENSAI</span>
      </div>

      {/* Navigation */}
      <div className="flex-1 px-4 space-y-2">
        {/* Mock Links for future scalability */}
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white/50 hover:text-white hover:bg-white/5 transition-all font-bold text-sm">
          <LayoutDashboard className="w-5 h-5" /> Overview
        </button>
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white/50 hover:text-white hover:bg-white/5 transition-all font-bold text-sm">
          <Map className="w-5 h-5" /> Career Roadmap
        </button>
        
        {/* Active Link */}
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-[#ffcc00]/20 to-transparent border-l-2 border-[#ffcc00] text-[#ffcc00] font-black text-sm shadow-[inset_20px_0_40px_-20px_rgba(255,204,0,0.3)]">
          <Activity className="w-5 h-5 text-[#ffcc00]" /> Skill Decay
        </button>
      </div>

      {/* User / Logout */}
      <div className="px-4 mt-auto">
        <div className="bg-black/20 border border-white/10 rounded-2xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#207ae2] to-[#12519e] flex items-center justify-center text-xs font-bold text-white border border-white/20 shrink-0">
              U
            </div>
            <div className="truncate text-xs font-bold text-white/80">User Profile</div>
          </div>
          <button className="p-1.5 text-white/40 hover:text-white transition-colors">
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
