import React from 'react';
import { useStore } from '@/store/useStore';
import { RefreshCw, Database, Activity, AlertTriangle, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export function SummaryBar() {
  const { skills, github_sync_status, syncGitHub } = useStore();

  const total = skills.length;
  const freshCount = skills.filter(s => s.freshness_label === 'Fresh').length;
  const agingCount = skills.filter(s => s.freshness_label === 'Aging').length;
  const staleCount = skills.filter(s => s.freshness_label === 'Stale').length;

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
      <div className="flex gap-4 w-full sm:w-auto flex-wrap">
        <div className="bg-white/[0.08] backdrop-blur-md border border-white/20 rounded-2xl px-5 py-3 flex items-center gap-3 shadow-[0_4px_12px_rgba(9,44,92,0.2)]">
          <Database className="w-5 h-5 text-white/50" />
          <div>
            <div className="text-xs text-white/50 font-bold uppercase tracking-wider">Total</div>
            <div className="text-xl font-black text-white">{total}</div>
          </div>
        </div>
        
        <div className="bg-[#1D9E75]/10 border border-[#1D9E75]/30 rounded-2xl px-5 py-3 flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-[#1D9E75]" />
          <div>
            <div className="text-xs text-[#1D9E75]/70 font-bold uppercase tracking-wider">Fresh</div>
            <div className="text-xl font-black text-[#1D9E75]">{freshCount}</div>
          </div>
        </div>

        <div className="bg-[#EF9F27]/10 border border-[#EF9F27]/30 rounded-2xl px-5 py-3 flex items-center gap-3">
          <Activity className="w-5 h-5 text-[#EF9F27]" />
          <div>
            <div className="text-xs text-[#EF9F27]/70 font-bold uppercase tracking-wider">Aging</div>
            <div className="text-xl font-black text-[#EF9F27]">{agingCount}</div>
          </div>
        </div>

        <motion.div 
          animate={staleCount > 0 ? { scale: [1, 1.02, 1] } : {}} 
          transition={{ repeat: Infinity, duration: 2 }}
          className="bg-[#D85A30]/10 border border-[#D85A30]/30 rounded-2xl px-5 py-3 flex items-center gap-3"
        >
          <AlertTriangle className="w-5 h-5 text-[#D85A30]" />
          <div>
            <div className="text-xs text-[#D85A30]/70 font-bold uppercase tracking-wider">Stale</div>
            <div className="text-xl font-black text-[#D85A30]">{staleCount}</div>
          </div>
        </motion.div>
      </div>

      <button 
        onClick={syncGitHub}
        disabled={github_sync_status === 'syncing'}
        className={`px-5 py-3 rounded-2xl border flex items-center gap-2 font-bold transition-all ${
          github_sync_status === 'syncing' 
            ? 'bg-white/5 border-white/10 text-white/50 cursor-not-allowed' 
            : 'bg-white/10 border-white/20 hover:bg-white/20 text-white'
        }`}
      >
        <RefreshCw className={`w-4 h-4 ${github_sync_status === 'syncing' ? 'animate-spin' : ''}`} />
        {github_sync_status === 'syncing' ? 'Syncing...' : github_sync_status === 'done' ? 'Synced!' : 'Sync GitHub'}
      </button>
    </div>
  );
}
