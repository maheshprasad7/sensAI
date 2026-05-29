import React from 'react';
import { useStore } from '@/store/useStore';
import { motion, AnimatePresence } from 'framer-motion';
import { X, BookOpen, BrainCircuit, Rocket, CheckCircle2, ChevronRight, AlertCircle, Loader2 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, ReferenceLine, ResponsiveContainer } from 'recharts';

export function DecayPanel() {
  const { 
    skills, selected_skill_id, panel_open, panel_tab, 
    closePanel, setPanelTab, unlockRevision, startMockInterview,
    submitMockAnswers, generateChallenge, completeChallenge,
    coaching_feedback, is_loading_coaching, is_loading_revision,
    is_loading_mock, is_loading_challenge, revision_unlocked,
    mock_interview_questions, mock_interview_answers, mock_interview_result,
    challenge_result
  } = useStore();

  const skill = skills.find(s => s.id === selected_skill_id);
  const [mockAns, setMockAns] = React.useState<string[]>(Array(10).fill(''));
  const [currentQ, setCurrentQ] = React.useState(0);

  // Reset local state when panel opens for new skill
  React.useEffect(() => {
    if (panel_open && selected_skill_id) {
      setMockAns(Array(10).fill(''));
      setCurrentQ(0);
    }
  }, [panel_open, selected_skill_id]);

  if (!panel_open || !skill) return null;

  const getColor = (label: string) => {
    if (label === 'Fresh') return '#1D9E75';
    if (label === 'Aging') return '#EF9F27';
    return '#D85A30';
  };

  const chartData = Array.from({ length: 90 }, (_, i) => {
    // Project future decay
    const daysSince = skill.days_since_used + i;
    const score = Math.max(0, Math.round(100 - ((daysSince / skill.decay_rate_days) * 100)));
    return { day: i, score };
  });

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'tween', duration: 0.3, ease: 'easeOut' }}
        className="fixed inset-y-0 right-0 w-full md:w-[600px] bg-[#092c5c]/95 backdrop-blur-3xl border-l border-white/20 z-50 overflow-y-auto flex flex-col shadow-[-20px_0_50px_rgba(9,44,92,0.8)]"
      >
        <div className="sticky top-0 bg-[#092c5c]/90 backdrop-blur-xl border-b border-white/20 p-6 flex items-center justify-between z-10">
          <div className="flex items-center gap-4">
            <h2 className="text-3xl font-black text-white">{skill.name}</h2>
            <span 
              className="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full border"
              style={{ color: getColor(skill.freshness_label), borderColor: `${getColor(skill.freshness_label)}50`, backgroundColor: `${getColor(skill.freshness_label)}15` }}
            >
              {skill.freshness_label}
            </span>
          </div>
          <button onClick={closePanel} className="p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 flex-1 space-y-8">
          {panel_tab === 'detail' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              {/* Decay Score & Curve */}
              <div className="bg-white/[0.08] backdrop-blur-md border border-white/20 rounded-3xl p-6 shadow-[0_8px_32px_rgba(9,44,92,0.25)]">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-white/70 font-bold uppercase tracking-wider text-xs mb-1">Current Score</h3>
                    <div className="text-4xl font-black" style={{ color: getColor(skill.freshness_label) }}>
                      {skill.decay_score}<span className="text-lg text-white/30">/100</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <h3 className="text-white/70 font-bold uppercase tracking-wider text-xs mb-1">Last Used</h3>
                    <div className="text-xl font-bold text-white">{skill.days_since_used} days ago</div>
                  </div>
                </div>

                <div className="h-[200px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                      <XAxis dataKey="day" stroke="rgba(255,255,255,0.2)" tick={{fill: 'rgba(255,255,255,0.5)', fontSize: 10}} />
                      <YAxis domain={[0, 100]} stroke="rgba(255,255,255,0.2)" tick={{fill: 'rgba(255,255,255,0.5)', fontSize: 10}} />
                      <ReferenceLine y={40} stroke="#D85A30" strokeDasharray="3 3" />
                      <Line type="monotone" dataKey="score" stroke={getColor(skill.freshness_label)} strokeWidth={3} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* AI Coaching Block */}
              {(skill.freshness_label === 'Aging' || skill.freshness_label === 'Stale') && (
                <div className="bg-white/[0.12] backdrop-blur-md border border-white/30 rounded-3xl p-6 relative overflow-hidden shadow-[0_8px_32px_rgba(9,44,92,0.25)]">
                  <div className="absolute top-0 left-0 w-1 h-full bg-[#ffcc00]" />
                  <div className="flex items-center gap-2 mb-4">
                    <BrainCircuit className="w-5 h-5 text-[#ffcc00]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#ffcc00]">AI Coaching Feedback</span>
                  </div>
                  
                  {is_loading_coaching || !coaching_feedback ? (
                    <div className="space-y-3 animate-pulse">
                      <div className="h-6 bg-white/10 rounded w-3/4"></div>
                      <div className="h-4 bg-white/10 rounded w-full"></div>
                      <div className="h-4 bg-white/10 rounded w-5/6"></div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="inline-block px-2 py-1 rounded bg-red-500/20 text-red-400 text-[10px] font-bold uppercase tracking-wider border border-red-500/30">
                        {coaching_feedback.urgency} Urgency
                      </div>
                      <h4 className="text-lg font-bold text-white">{coaching_feedback.headline}</h4>
                      <div className="space-y-2 text-sm">
                        <p className="flex gap-2 text-white/80"><AlertCircle className="w-4 h-4 text-[#D85A30] shrink-0 mt-0.5" /> <span>{coaching_feedback.losing}</span></p>
                        <p className="flex gap-2 text-white/80"><CheckCircle2 className="w-4 h-4 text-[#1D9E75] shrink-0 mt-0.5" /> <span>{coaching_feedback.fix}</span></p>
                        <p className="text-[#ffcc00] font-semibold mt-2 pt-2 border-t border-white/10">Est. Reactivation: {coaching_feedback.hours} hours • {coaching_feedback.market}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col gap-3">
                <button 
                  onClick={() => unlockRevision(skill)}
                  disabled={is_loading_revision}
                  className="w-full py-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold flex items-center justify-between px-6 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <BookOpen className="w-5 h-5 text-[#ffcc00]" />
                    {is_loading_revision ? 'Generating Revision Content...' : 'Revise This Skill'}
                  </div>
                  {is_loading_revision ? <Loader2 className="w-5 h-5 animate-spin" /> : <ChevronRight className="w-5 h-5 text-white/50" />}
                </button>

                <div className="relative group">
                  <button 
                    onClick={() => startMockInterview(skill)}
                    disabled={!revision_unlocked || is_loading_mock}
                    className={`w-full py-4 rounded-2xl border flex items-center justify-between px-6 transition-all ${
                      revision_unlocked 
                        ? 'bg-[#12519e]/40 hover:bg-[#12519e]/60 border-[#12519e] text-white font-bold' 
                        : 'bg-white/5 border-white/5 text-white/30 font-semibold cursor-not-allowed'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <BrainCircuit className="w-5 h-5" />
                      {is_loading_mock ? 'Preparing Interview...' : 'Take Mock Interview'}
                    </div>
                    {is_loading_mock ? <Loader2 className="w-5 h-5 animate-spin" /> : <ChevronRight className="w-5 h-5 opacity-50" />}
                  </button>
                  {!revision_unlocked && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-1.5 bg-black text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                      Revise the skill first to unlock
                    </div>
                  )}
                </div>

                <button 
                  onClick={() => generateChallenge(skill)}
                  disabled={is_loading_challenge}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#ffcc00] to-[#ffd900] text-[#092c5c] hover:scale-[1.02] shadow-[0_0_15px_rgba(255,204,0,0.2)] font-black flex items-center justify-between px-6 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <Rocket className="w-5 h-5" />
                    {is_loading_challenge ? 'Generating Challenge Brief...' : 'Generate 48h Challenge'}
                  </div>
                  {is_loading_challenge ? <Loader2 className="w-5 h-5 animate-spin" /> : <ChevronRight className="w-5 h-5" />}
                </button>
              </div>
            </motion.div>
          )}

          {panel_tab === 'revision' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <button onClick={() => setPanelTab('detail')} className="text-white/50 hover:text-white flex items-center gap-2 text-sm font-bold mb-6">
                <ChevronRight className="w-4 h-4 rotate-180" /> Back to detail
              </button>
              <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
                <h3 className="text-xl font-black text-[#ffcc00] mb-4">AI Revision Content</h3>
                <p className="text-white/80 leading-relaxed mb-4">
                  (Mocked Response from Prompt C)
                  <br/><br/>
                  <strong>Key Concepts:</strong> Ensure you understand component lifecycles, state management nuances, and context boundaries.
                  <br/><br/>
                  <strong>Common Mistakes:</strong> Avoid mutating state directly. Watch out for infinite loops in useEffect dependencies.
                </p>
                <div className="p-4 bg-black/30 rounded-xl border border-white/5 font-mono text-sm text-[#1D9E75]">
                  // Quick Recall Snippet<br/>
                  const [state, setState] = useState(initial);<br/>
                  useEffect(() =&gt; {'{'} setup(); return cleanup; {'}'}, [deps]);
                </div>
              </div>
              <button 
                onClick={() => startMockInterview(skill)}
                className="w-full py-4 rounded-2xl bg-[#12519e] hover:bg-[#1553a1] text-white font-bold flex items-center justify-center gap-2"
              >
                Proceed to Mock Interview <ChevronRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}

          {panel_tab === 'mock_interview' && !mock_interview_result && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
               <h3 className="text-xl font-black text-white">10 Questions — {skill.name}</h3>
               <div className="flex gap-1 mb-6">
                 {mock_interview_questions.map((_, i) => (
                   <div key={i} className={`h-1.5 flex-1 rounded-full ${i <= currentQ ? 'bg-[#ffcc00]' : 'bg-white/10'}`} />
                 ))}
               </div>
               
               <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
                 <h4 className="text-lg font-bold text-white mb-4">
                   {mock_interview_questions[currentQ]?.question}
                 </h4>
                 <textarea
                   rows={6}
                   value={mockAns[currentQ]}
                   onChange={(e) => {
                     const newAns = [...mockAns];
                     newAns[currentQ] = e.target.value;
                     setMockAns(newAns);
                   }}
                   className="w-full bg-black/20 border border-white/20 rounded-xl p-4 text-white placeholder-white/30 focus:border-[#ffcc00] focus:ring-1 focus:ring-[#ffcc00] outline-none resize-none"
                   placeholder="Type your answer here..."
                 />
               </div>

               <div className="flex justify-between items-center">
                 <span className="text-sm font-bold text-white/50">Question {currentQ + 1} of 10</span>
                 {currentQ < 9 ? (
                   <button 
                     onClick={() => setCurrentQ(q => q + 1)}
                     className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold flex items-center gap-2"
                   >
                     Next <ChevronRight className="w-4 h-4" />
                   </button>
                 ) : (
                   <button 
                     onClick={() => submitMockAnswers(mockAns)}
                     disabled={is_loading_mock}
                     className="px-6 py-3 rounded-xl bg-[#1D9E75] hover:bg-[#158661] text-white font-bold flex items-center gap-2"
                   >
                     {is_loading_mock ? 'Scoring...' : 'Submit Answers'} <CheckCircle2 className="w-4 h-4" />
                   </button>
                 )}
               </div>
            </motion.div>
          )}

          {panel_tab === 'mock_interview' && mock_interview_result && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6">
              <div className="text-center p-8 bg-white/5 border border-white/10 rounded-3xl">
                <div className="text-6xl font-black mb-2" style={{ color: mock_interview_result.score > 70 ? '#1D9E75' : '#EF9F27' }}>
                  {mock_interview_result.score}<span className="text-2xl text-white/30">/100</span>
                </div>
                <div className="text-sm font-bold text-white/50 uppercase tracking-wider">Evaluation Score</div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#1D9E75]/10 border border-[#1D9E75]/30 rounded-2xl p-4">
                  <h4 className="text-xs font-bold text-[#1D9E75] uppercase tracking-wider mb-2">Strong Areas</h4>
                  <ul className="text-sm text-white/80 space-y-1 list-disc list-inside">
                    {mock_interview_result.strong_areas.map((a: string) => <li key={a}>{a}</li>)}
                  </ul>
                </div>
                <div className="bg-[#D85A30]/10 border border-[#D85A30]/30 rounded-2xl p-4">
                  <h4 className="text-xs font-bold text-[#D85A30] uppercase tracking-wider mb-2">Weak Spots</h4>
                  <ul className="text-sm text-white/80 space-y-1 list-disc list-inside">
                    {mock_interview_result.weak_spots.map((a: string) => <li key={a}>{a}</li>)}
                  </ul>
                </div>
              </div>

              <div className="p-6 bg-[#12519e]/20 border border-[#12519e]/50 rounded-3xl mt-8 text-center">
                <h4 className="text-lg font-bold text-white mb-2">You have tested your knowledge.</h4>
                <p className="text-white/70 mb-6">Now build something to lock it in and fix those weak spots.</p>
                <button 
                  onClick={() => generateChallenge(skill, true)}
                  disabled={is_loading_challenge}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#ffcc00] to-[#ffd900] text-[#092c5c] hover:scale-[1.02] shadow-[0_0_15px_rgba(255,204,0,0.2)] font-black flex items-center justify-center gap-3"
                >
                  <Rocket className="w-5 h-5" />
                  {is_loading_challenge ? 'Generating...' : 'Generate 48h Challenge'}
                </button>
              </div>
            </motion.div>
          )}

          {panel_tab === 'challenge' && challenge_result && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
               <button onClick={() => setPanelTab('detail')} className="text-white/50 hover:text-white flex items-center gap-2 text-sm font-bold mb-4">
                <ChevronRight className="w-4 h-4 rotate-180" /> Back to detail
              </button>
              
              <div className="bg-white/5 border border-white/10 rounded-3xl p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                  <Rocket className="w-32 h-32" />
                </div>
                
                <h2 className="text-2xl font-black text-white mb-2">{challenge_result.title}</h2>
                <p className="text-[#ffcc00] font-semibold text-sm mb-6">{challenge_result.one_liner}</p>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs font-bold text-white/50 uppercase tracking-wider mb-2">Recruiter Signal</h4>
                    <p className="text-sm text-white/90">{challenge_result.why}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-xs font-bold text-white/50 uppercase tracking-wider mb-2">Tech Stack</h4>
                    <div className="flex flex-wrap gap-2">
                      {challenge_result.tech_stack.map((t: string) => (
                        <span key={t} className="px-2 py-1 bg-white/10 border border-white/20 rounded text-xs font-bold text-white/80">{t}</span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-white/50 uppercase tracking-wider mb-2">Structure</h4>
                    <pre className="p-3 bg-black/40 border border-white/10 rounded-xl text-xs text-blue-300 font-mono overflow-x-auto">
                      {challenge_result.folder_structure}
                    </pre>
                  </div>

                  <div className="bg-[#1D9E75]/10 border border-[#1D9E75]/30 rounded-xl p-4">
                    <h4 className="text-xs font-bold text-[#1D9E75] uppercase tracking-wider mb-2">Resume Bullet Earned</h4>
                    <p className="text-sm text-white font-semibold">{challenge_result.bullet}</p>
                  </div>
                  
                  <div className="text-xs text-white/40 italic">
                    Stretch Goal: {challenge_result.stretch}
                  </div>
                </div>
              </div>

              <button 
                onClick={() => completeChallenge(skill.id)}
                className="w-full py-4 rounded-2xl bg-[#1D9E75] hover:bg-[#158661] text-white font-black flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(29,158,117,0.3)] transition-all hover:scale-[1.02]"
              >
                Mark as Complete <CheckCircle2 className="w-5 h-5" />
              </button>
            </motion.div>
          )}

        </div>
      </motion.div>
    </AnimatePresence>
  );
}
