import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, Check, Plus, X } from 'lucide-react';
import { SensaiLogo } from '@/components/ui/sensai-logo';

export function OnboardingFlow({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(1);
  const totalSteps = 4;
  const progress = step === 1 ? 17 : step === 2 ? 33 : step === 3 ? 50 : 100;

  // Step 3 State
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState('');
  const [interests, setInterests] = useState<string[]>([]);
  const [interestInput, setInterestInput] = useState('');

  const quickSkills = ['JavaScript', 'Python', 'Java', 'C++', 'React', 'Node.js', 'SQL', 'Git'];
  const quickInterests = ['AI/ML', 'Web Development', 'Mobile Apps', 'Data Science', 'Cloud Computing', 'Cybersecurity', 'Game Development', 'DevOps'];

  const toggleItem = (list: string[], setList: (l: string[]) => void, item: string) => {
    if (list.includes(item)) {
      setList(list.filter(i => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, list: string[], setList: (l: string[]) => void, input: string, setInput: (s: string) => void) => {
    if (e.key === 'Enter' && input.trim() !== '') {
      e.preventDefault();
      if (!list.includes(input.trim())) {
        setList([...list, input.trim()]);
      }
      setInput('');
    }
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0
    })
  };

  const [direction, setDirection] = useState(1);

  const nextStep = () => {
    if (step < totalSteps) {
      setDirection(1);
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  const prevStep = () => {
    if (step > 1) {
      setDirection(-1);
      setStep(step - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#207ae2] via-[#12519e] to-[#092c5c] flex flex-col items-center justify-center p-6 relative overflow-hidden z-20">
      {/* Background aesthetics */}
      <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:54px_54px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-[#ffcc00]/15 to-transparent blur-[120px] rounded-full pointer-events-none" />

      {/* Header */}
      <div className="w-full max-w-2xl flex flex-col items-center mb-8 relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <SensaiLogo size={42} className="filter drop-shadow-[0_0_8px_rgba(255,204,0,0.4)]" />
          <span className="text-[#ffcc00] font-playpretend font-normal text-2xl tracking-[0.02em] uppercase">
            SENSAI
          </span>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden mb-2">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="h-full bg-[#ffcc00] shadow-[0_0_10px_rgba(255,204,0,0.8)]"
          />
        </div>
        <div className="w-full flex justify-between text-xs font-bold text-white/50 uppercase tracking-wider">
          <span>Step {step} of {totalSteps}</span>
          <span className="text-[#ffcc00]">{progress}% Completed</span>
        </div>
      </div>

      {/* Form Card */}
      <div className="w-full max-w-2xl relative z-10 h-[500px]">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 bg-white/[0.08] backdrop-blur-xl border border-white/20 rounded-3xl p-8 sm:p-10 shadow-2xl flex flex-col"
          >
            {/* Step 1: Create Account */}
            {step === 1 && (
              <div className="flex flex-col h-full">
                <h2 className="text-3xl font-extrabold text-[#ffcc00] mb-2">Create Account</h2>
                <p className="text-white/80 mb-8 font-semibold">Join the next generation of career development.</p>
                
                <div className="space-y-4 flex-1">
                  <input type="email" placeholder="Email address" className="w-full bg-black/20 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/40 focus:outline-none focus:border-[#ffcc00]/60 focus:ring-1 focus:ring-[#ffcc00]/60 transition-all font-medium" />
                  <input type="text" placeholder="GitHub username" className="w-full bg-black/20 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/40 focus:outline-none focus:border-[#ffcc00]/60 focus:ring-1 focus:ring-[#ffcc00]/60 transition-all font-medium" />
                  <div className="grid grid-cols-2 gap-4">
                    <input type="password" placeholder="Password" className="w-full bg-black/20 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/40 focus:outline-none focus:border-[#ffcc00]/60 focus:ring-1 focus:ring-[#ffcc00]/60 transition-all font-medium" />
                    <input type="password" placeholder="Confirm password" className="w-full bg-black/20 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/40 focus:outline-none focus:border-[#ffcc00]/60 focus:ring-1 focus:ring-[#ffcc00]/60 transition-all font-medium" />
                  </div>
                </div>

                <div className="flex items-center justify-between mt-8">
                  <a href="#" className="text-sm font-semibold text-white/60 hover:text-[#ffcc00] transition-colors">Already have an account? Log in here</a>
                  <button onClick={nextStep} className="px-8 py-3.5 rounded-full bg-[#ffcc00] text-[#092c5c] font-black hover:bg-[#ffe53b] transition-all hover:scale-105 shadow-[0_0_15px_rgba(255,204,0,0.3)] flex items-center gap-2">
                    Next <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: About You */}
            {step === 2 && (
              <div className="flex flex-col h-full">
                <h2 className="text-3xl font-extrabold text-[#ffcc00] mb-2">About You</h2>
                <p className="text-white/80 mb-6 font-semibold">Help us tailor your career roadmap.</p>
                
                <div className="space-y-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                  <input type="text" placeholder="First Name" className="w-full bg-black/20 border border-white/10 rounded-xl px-5 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#ffcc00]/60 transition-all font-medium" />
                  
                  <div className="grid grid-cols-2 gap-4">
                    <select className="w-full bg-black/20 border border-white/10 rounded-xl px-5 py-3 text-white focus:outline-none focus:border-[#ffcc00]/60 transition-all font-medium appearance-none">
                      <option value="" disabled selected>Education Level</option>
                      <option value="highschool">High School</option>
                      <option value="bachelors">Bachelor's</option>
                      <option value="masters">Master's</option>
                      <option value="other">Other</option>
                    </select>
                    
                    <select className="w-full bg-black/20 border border-white/10 rounded-xl px-5 py-3 text-white focus:outline-none focus:border-[#ffcc00]/60 transition-all font-medium appearance-none">
                      <option value="" disabled selected>Field of Study</option>
                      <option value="cs">Computer Science</option>
                      <option value="it">IT</option>
                      <option value="engineering">Engineering</option>
                      <option value="science">Science</option>
                      <option value="management">Management</option>
                      <option value="commerce">Commerce</option>
                      <option value="arts">Arts</option>
                      <option value="biology">Biology</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <select className="w-full bg-black/20 border border-white/10 rounded-xl px-5 py-3 text-white focus:outline-none focus:border-[#ffcc00]/60 transition-all font-medium appearance-none">
                    <option value="" disabled selected>Current Status</option>
                    <option value="student">Student</option>
                    <option value="recentgrad">Recent Graduate</option>
                    <option value="working">Working Professional</option>
                    <option value="switcher">Career Switcher</option>
                  </select>

                  <select className="w-full bg-black/20 border border-white/10 rounded-xl px-5 py-3 text-white focus:outline-none focus:border-[#ffcc00]/60 transition-all font-medium appearance-none">
                    <option value="" disabled selected>Career Stage</option>
                    <option value="exploring">Just Exploring</option>
                    <option value="student">Student</option>
                    <option value="intern">Intern / Trainee</option>
                    <option value="junior">Junior / Entry-level</option>
                    <option value="mid">Mid-level</option>
                    <option value="senior">Senior / Lead</option>
                  </select>
                </div>

                <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/10">
                  <button onClick={prevStep} className="px-6 py-3 rounded-full text-white/70 hover:text-white hover:bg-white/5 transition-all flex items-center gap-2 font-bold">
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                  <button onClick={nextStep} className="px-8 py-3.5 rounded-full bg-[#ffcc00] text-[#092c5c] font-black hover:bg-[#ffe53b] transition-all hover:scale-105 shadow-[0_0_15px_rgba(255,204,0,0.3)] flex items-center gap-2">
                    Next <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Skills & Interests */}
            {step === 3 && (
              <div className="flex flex-col h-full">
                <h2 className="text-3xl font-extrabold text-[#ffcc00] mb-2">Skills & Interests</h2>
                <p className="text-white/80 mb-4 font-semibold text-sm">Build your profile with what you know and what you love.</p>
                
                <div className="flex-1 overflow-y-auto pr-2 space-y-5 custom-scrollbar">
                  {/* Skills Section */}
                  <div>
                    <label className="block text-xs font-bold text-[#ffcc00] uppercase tracking-wider mb-2">Your Skills</label>
                    <div className="relative mb-3">
                      <input 
                        type="text" 
                        value={skillInput}
                        onChange={(e) => setSkillInput(e.target.value)}
                        onKeyDown={(e) => handleKeyDown(e, skills, setSkills, skillInput, setSkillInput)}
                        placeholder="Type a skill and press Enter..." 
                        className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-white/40 focus:outline-none focus:border-[#ffcc00]/60 transition-all font-medium text-sm" 
                      />
                      <button 
                        onClick={() => {
                          if (skillInput.trim()) {
                            if (!skills.includes(skillInput.trim())) setSkills([...skills, skillInput.trim()]);
                            setSkillInput('');
                          }
                        }}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1 bg-white/10 rounded-md hover:bg-[#ffcc00]/20 hover:text-[#ffcc00] transition-colors text-white/60"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {quickSkills.map(skill => {
                        const isSelected = skills.includes(skill);
                        return (
                          <button
                            key={skill}
                            onClick={() => toggleItem(skills, setSkills, skill)}
                            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all border ${
                              isSelected 
                                ? 'bg-[#ffcc00]/20 border-[#ffcc00]/50 text-[#ffcc00]' 
                                : 'bg-white/5 border-white/10 text-white/70 hover:border-white/30 hover:bg-white/10'
                            }`}
                          >
                            {skill} {isSelected && <Check className="w-3 h-3 inline-block ml-1" />}
                          </button>
                        );
                      })}
                      {skills.filter(s => !quickSkills.includes(s)).map(skill => (
                        <span key={skill} className="px-3 py-1.5 rounded-full text-xs font-bold bg-[#ffcc00]/20 border border-[#ffcc00]/50 text-[#ffcc00] flex items-center gap-1">
                          {skill}
                          <X className="w-3 h-3 cursor-pointer hover:text-white" onClick={() => setSkills(skills.filter(s => s !== skill))} />
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Interests Section */}
                  <div>
                    <label className="block text-xs font-bold text-[#ffcc00] uppercase tracking-wider mb-2">Your Interests</label>
                    <div className="relative mb-3">
                      <input 
                        type="text" 
                        value={interestInput}
                        onChange={(e) => setInterestInput(e.target.value)}
                        onKeyDown={(e) => handleKeyDown(e, interests, setInterests, interestInput, setInterestInput)}
                        placeholder="Type an interest and press Enter..." 
                        className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-white/40 focus:outline-none focus:border-[#ffcc00]/60 transition-all font-medium text-sm" 
                      />
                      <button 
                        onClick={() => {
                          if (interestInput.trim()) {
                            if (!interests.includes(interestInput.trim())) setInterests([...interests, interestInput.trim()]);
                            setInterestInput('');
                          }
                        }}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1 bg-white/10 rounded-md hover:bg-[#ffcc00]/20 hover:text-[#ffcc00] transition-colors text-white/60"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {quickInterests.map(interest => {
                        const isSelected = interests.includes(interest);
                        return (
                          <button
                            key={interest}
                            onClick={() => toggleItem(interests, setInterests, interest)}
                            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all border ${
                              isSelected 
                                ? 'bg-[#ffcc00]/20 border-[#ffcc00]/50 text-[#ffcc00]' 
                                : 'bg-white/5 border-white/10 text-white/70 hover:border-white/30 hover:bg-white/10'
                            }`}
                          >
                            {interest} {isSelected && <Check className="w-3 h-3 inline-block ml-1" />}
                          </button>
                        );
                      })}
                      {interests.filter(i => !quickInterests.includes(i)).map(interest => (
                        <span key={interest} className="px-3 py-1.5 rounded-full text-xs font-bold bg-[#ffcc00]/20 border border-[#ffcc00]/50 text-[#ffcc00] flex items-center gap-1">
                          {interest}
                          <X className="w-3 h-3 cursor-pointer hover:text-white" onClick={() => setInterests(interests.filter(i => i !== interest))} />
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
                  <button onClick={prevStep} className="px-6 py-3 rounded-full text-white/70 hover:text-white hover:bg-white/5 transition-all flex items-center gap-2 font-bold">
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                  <button onClick={nextStep} className="px-8 py-3.5 rounded-full bg-[#ffcc00] text-[#092c5c] font-black hover:bg-[#ffe53b] transition-all hover:scale-105 shadow-[0_0_15px_rgba(255,204,0,0.3)] flex items-center gap-2">
                    Next <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Your Goal */}
            {step === 4 && (
              <div className="flex flex-col h-full">
                <h2 className="text-3xl font-extrabold text-[#ffcc00] mb-2">Your Goal</h2>
                <p className="text-white/80 mb-6 font-semibold">What are you trying to achieve?</p>
                
                <div className="flex-1">
                  <textarea 
                    placeholder="E.g., I want to transition into machine learning and need a roadmap to master deep learning frameworks within 6 months..." 
                    className="w-full h-full min-h-[200px] bg-black/20 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/40 focus:outline-none focus:border-[#ffcc00]/60 transition-all font-medium resize-none custom-scrollbar" 
                  />
                </div>

                <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/10">
                  <button onClick={prevStep} className="px-6 py-3 rounded-full text-white/70 hover:text-white hover:bg-white/5 transition-all flex items-center gap-2 font-bold">
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                  <button onClick={nextStep} className="px-10 py-3.5 rounded-full bg-gradient-to-r from-[#ffcc00] to-[#ffd900] text-[#092c5c] font-black hover:from-[#ffd900] hover:to-[#ffe53b] transition-all hover:scale-105 shadow-[0_0_20px_rgba(255,204,0,0.4)] flex items-center gap-2 uppercase tracking-wide">
                    Finish & Launch <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 204, 0, 0.5);
        }
      `}</style>
    </div>
  );
}
