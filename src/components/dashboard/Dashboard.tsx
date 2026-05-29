import React from 'react';
import { Sidebar } from './Sidebar';
import { SummaryBar } from './SummaryBar';
import { GenomeGraph } from './GenomeGraph';
import { SkillList } from './SkillList';
import { DecayPanel } from './DecayPanel';

export function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gradient-to-b from-[#207ae2] via-[#12519e] to-[#092c5c] text-white selection:bg-[#ffcc00]/35 font-sans relative overflow-hidden">
      
      {/* Subtle grid background for the blue theme */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      
      <Sidebar />

      <div className="flex-1 h-screen overflow-y-auto pt-10 pb-12 px-6 sm:px-8 relative z-10">
        <div className="max-w-[1400px] mx-auto">
          <SummaryBar />
          
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-1">
              <SkillList />
            </div>
            <div className="lg:col-span-3">
              <GenomeGraph />
            </div>
          </div>
        </div>
      </div>
      
      <DecayPanel />
    </div>
  );
}
