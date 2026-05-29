import React from 'react';
import { useStore } from '@/store/useStore';
import { ChevronRight } from 'lucide-react';

export function SkillList() {
  const { skills, selectSkill, selected_skill_id } = useStore();

  const sortedSkills = [...skills].sort((a, b) => a.decay_score - b.decay_score);

  const getColor = (label: string) => {
    if (label === 'Fresh') return '#1D9E75';
    if (label === 'Aging') return '#EF9F27';
    return '#D85A30';
  };

  return (
    <div className="bg-white/[0.08] backdrop-blur-md border border-white/20 rounded-3xl p-6 h-[600px] flex flex-col shadow-[0_8px_32px_rgba(9,44,92,0.25)]">
      <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Skill Freshness List</h3>
      
      <div className="flex-1 overflow-y-auto pr-2 space-y-2" style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(255,255,255,0.1) transparent' }}>
        {sortedSkills.map((skill) => (
          <div 
            key={skill.id}
            onClick={() => selectSkill(skill.id)}
            className={`p-4 rounded-2xl cursor-pointer border transition-all ${
              selected_skill_id === skill.id 
                ? 'bg-white/10 border-white/30' 
                : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/20'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div 
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: getColor(skill.freshness_label) }}
                />
                <span className="font-bold text-white">{skill.name}</span>
              </div>
              <div className="text-xs text-white/50 font-medium">
                {skill.days_since_used}d ago
              </div>
            </div>
            
            <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden mb-3">
              <div 
                className="h-full rounded-full transition-all duration-1000"
                style={{ 
                  width: `${skill.decay_score}%`,
                  backgroundColor: getColor(skill.freshness_label)
                }}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold" style={{ color: getColor(skill.freshness_label) }}>
                {skill.decay_score}/100
              </span>
              {(skill.freshness_label === 'Aging' || skill.freshness_label === 'Stale') && (
                <button className="text-[10px] font-black uppercase tracking-wider text-white/70 hover:text-white flex items-center gap-1">
                  Fix Now <ChevronRight className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
        ))}
        {sortedSkills.length === 0 && (
          <div className="text-white/40 text-sm text-center mt-10">
            No skills tracked yet.
          </div>
        )}
      </div>
    </div>
  );
}
