import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Plus, X } from 'lucide-react';
import { useStore } from '@/store/useStore';

export function Onboarding({ onComplete }: { onComplete?: () => void }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    email: '',
    github: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    educationLevel: '',
    fieldOfStudy: '',
    currentStatus: '',
    careerStage: '',
    skills: [] as string[],
    interests: [] as string[],
    goal: ''
  });

  const [skillInput, setSkillInput] = useState('');
  const [interestInput, setInterestInput] = useState('');
  const initializeSkills = useStore((state) => state.initializeSkills);

  const updateForm = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => setStep((s) => Math.min(s + 1, 4));
  const handleBack = () => setStep((s) => Math.max(s - 1, 1));

  const getProgress = () => {
    switch (step) {
      case 1: return 17;
      case 2: return 33;
      case 3: return 50;
      case 4: return 100;
      default: return 0;
    }
  };

  const quickSkills = ['JavaScript', 'Python', 'Java', 'C++', 'React', 'Node.js', 'SQL', 'Git'];
  const quickInterests = ['AI/ML', 'Web Development', 'Mobile Apps', 'Data Science', 'Cloud Computing', 'Cybersecurity', 'Game Development', 'DevOps'];

  const addSkill = (skill: string) => {
    if (skill.trim() && !formData.skills.includes(skill.trim())) {
      updateForm('skills', [...formData.skills, skill.trim()]);
    }
    setSkillInput('');
  };

  const removeSkill = (skill: string) => {
    updateForm('skills', formData.skills.filter((s) => s !== skill));
  };

  const addInterest = (interest: string) => {
    if (interest.trim() && !formData.interests.includes(interest.trim())) {
      updateForm('interests', [...formData.interests, interest.trim()]);
    }
    setInterestInput('');
  };

  const removeInterest = (interest: string) => {
    updateForm('interests', formData.interests.filter((i) => i !== interest));
  };

  const slideVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] pt-24 pb-12 flex items-center justify-center px-4 sm:px-6 relative z-20">
      <div className="w-full max-w-2xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm font-semibold text-white/70 mb-2">
            <span>Step {step} of 4</span>
            <span className="text-[#ffcc00]">{getProgress()}%</span>
          </div>
          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-[#ffcc00] shadow-[0_0_10px_rgba(255,204,0,0.5)]"
              initial={{ width: 0 }}
              animate={{ width: `${getProgress()}%` }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            />
          </div>
        </div>

        {/* Form Container */}
        <div className="bg-[#0c3161]/60 backdrop-blur-xl border border-white/20 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                variants={slideVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-3xl font-bold text-[#ffcc00] mb-2 drop-shadow-[0_2px_4px_rgba(9,44,92,0.4)]">Create Account</h2>
                  <p className="text-white/80 font-medium">Let's get your SENSAI profile started.</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-white/90 mb-1.5 uppercase tracking-wide">Email address</label>
                    <input 
                      type="email" 
                      value={formData.email}
                      onChange={(e) => updateForm('email', e.target.value)}
                      className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#ffcc00] focus:ring-1 focus:ring-[#ffcc00] transition-all"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-white/90 mb-1.5 uppercase tracking-wide">GitHub username</label>
                    <input 
                      type="text" 
                      value={formData.github}
                      onChange={(e) => updateForm('github', e.target.value)}
                      className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#ffcc00] focus:ring-1 focus:ring-[#ffcc00] transition-all"
                      placeholder="johndoe"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-white/90 mb-1.5 uppercase tracking-wide">Password</label>
                      <input 
                        type="password" 
                        value={formData.password}
                        onChange={(e) => updateForm('password', e.target.value)}
                        className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#ffcc00] focus:ring-1 focus:ring-[#ffcc00] transition-all"
                        placeholder="••••••••"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-white/90 mb-1.5 uppercase tracking-wide">Confirm password</label>
                      <input 
                        type="password" 
                        value={formData.confirmPassword}
                        onChange={(e) => updateForm('confirmPassword', e.target.value)}
                        className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#ffcc00] focus:ring-1 focus:ring-[#ffcc00] transition-all"
                        placeholder="••••••••"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex flex-col items-center justify-between gap-4 sm:flex-row">
                  <button className="text-white/60 hover:text-white text-sm font-semibold transition-colors">
                    Already have an account? Log in here
                  </button>
                  <button 
                    onClick={handleNext}
                    className="w-full sm:w-auto px-8 py-3 rounded-xl bg-gradient-to-r from-[#ffcc00] to-[#ffd900] text-[#092c5c] font-black hover:scale-[1.02] transition-transform shadow-[0_0_15px_rgba(255,204,0,0.3)] flex items-center justify-center gap-2"
                  >
                    Next Step <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                variants={slideVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-3xl font-bold text-[#ffcc00] mb-2 drop-shadow-[0_2px_4px_rgba(9,44,92,0.4)]">About You</h2>
                  <p className="text-white/80 font-medium">Tell us about your background to personalize your roadmap.</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-white/90 mb-1.5 uppercase tracking-wide">First Name</label>
                    <input 
                      type="text" 
                      value={formData.firstName}
                      onChange={(e) => updateForm('firstName', e.target.value)}
                      className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#ffcc00] focus:ring-1 focus:ring-[#ffcc00] transition-all"
                      placeholder="Jane"
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-white/90 mb-1.5 uppercase tracking-wide">Education Level</label>
                      <select 
                        value={formData.educationLevel}
                        onChange={(e) => updateForm('educationLevel', e.target.value)}
                        className="w-full bg-[#12519e] border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#ffcc00] focus:ring-1 focus:ring-[#ffcc00] transition-all appearance-none"
                      >
                        <option value="" disabled>Select level...</option>
                        <option value="High School">High School</option>
                        <option value="Bachelor's">Bachelor's</option>
                        <option value="Master's">Master's</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-white/90 mb-1.5 uppercase tracking-wide">Field of Study</label>
                      <select 
                        value={formData.fieldOfStudy}
                        onChange={(e) => updateForm('fieldOfStudy', e.target.value)}
                        className="w-full bg-[#12519e] border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#ffcc00] focus:ring-1 focus:ring-[#ffcc00] transition-all appearance-none"
                      >
                        <option value="" disabled>Select field...</option>
                        <option value="Computer Science">Computer Science</option>
                        <option value="IT">IT</option>
                        <option value="Engineering">Engineering</option>
                        <option value="Science">Science</option>
                        <option value="Management">Management</option>
                        <option value="Commerce">Commerce</option>
                        <option value="Arts">Arts</option>
                        <option value="Biology">Biology</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-white/90 mb-1.5 uppercase tracking-wide">Current Status</label>
                      <select 
                        value={formData.currentStatus}
                        onChange={(e) => updateForm('currentStatus', e.target.value)}
                        className="w-full bg-[#12519e] border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#ffcc00] focus:ring-1 focus:ring-[#ffcc00] transition-all appearance-none"
                      >
                        <option value="" disabled>Select status...</option>
                        <option value="Student">Student</option>
                        <option value="Recent Graduate">Recent Graduate</option>
                        <option value="Working Professional">Working Professional</option>
                        <option value="Career Switcher">Career Switcher</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-white/90 mb-1.5 uppercase tracking-wide">Career Stage</label>
                      <select 
                        value={formData.careerStage}
                        onChange={(e) => updateForm('careerStage', e.target.value)}
                        className="w-full bg-[#12519e] border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#ffcc00] focus:ring-1 focus:ring-[#ffcc00] transition-all appearance-none"
                      >
                        <option value="" disabled>Select stage...</option>
                        <option value="Just Exploring">Just Exploring</option>
                        <option value="Student">Student</option>
                        <option value="Intern Trainee">Intern Trainee</option>
                        <option value="Junior Entry-level">Junior Entry-level</option>
                        <option value="Mid-level">Mid-level</option>
                        <option value="Senior Lead">Senior Lead</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <button 
                    onClick={handleBack}
                    className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 transition-colors flex items-center gap-2"
                  >
                    <ArrowLeft className="w-5 h-5" /> Back
                  </button>
                  <button 
                    onClick={handleNext}
                    className="px-8 py-3 rounded-xl bg-gradient-to-r from-[#ffcc00] to-[#ffd900] text-[#092c5c] font-black hover:scale-[1.02] transition-transform shadow-[0_0_15px_rgba(255,204,0,0.3)] flex items-center gap-2"
                  >
                    Next Step <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                variants={slideVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-3xl font-bold text-[#ffcc00] mb-2 drop-shadow-[0_2px_4px_rgba(9,44,92,0.4)]">Skills & Interests</h2>
                  <p className="text-white/80 font-medium">What do you know, and what do you want to learn?</p>
                </div>

                <div className="space-y-6">
                  {/* Skills Section */}
                  <div>
                    <label className="block text-sm font-bold text-white/90 mb-1.5 uppercase tracking-wide">Your Skills</label>
                    <div className="flex gap-2 mb-3">
                      <input 
                        type="text" 
                        value={skillInput}
                        onChange={(e) => setSkillInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill(skillInput))}
                        className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-white placeholder-white/40 focus:outline-none focus:border-[#ffcc00] focus:ring-1 focus:ring-[#ffcc00] transition-all"
                        placeholder="Type a skill and press Enter"
                      />
                      <button 
                        onClick={() => addSkill(skillInput)}
                        className="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 hover:bg-white/20 text-white transition-colors flex items-center justify-center"
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>
                    
                    {/* Selected Skills Chips */}
                    <div className="flex flex-wrap gap-2 mb-3">
                      {formData.skills.map((skill) => (
                        <span key={skill} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#ffcc00]/20 text-[#ffcc00] border border-[#ffcc00]/30 font-semibold text-sm">
                          {skill}
                          <button onClick={() => removeSkill(skill)} className="hover:text-white transition-colors">
                            <X className="w-4 h-4" />
                          </button>
                        </span>
                      ))}
                    </div>
                    
                    {/* Quick Add Skills */}
                    <div className="flex flex-wrap gap-2">
                      {quickSkills.filter(s => !formData.skills.includes(s)).map((skill) => (
                        <button 
                          key={skill}
                          onClick={() => addSkill(skill)}
                          className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 hover:bg-white/15 text-white/70 hover:text-white text-xs font-semibold transition-colors flex items-center gap-1"
                        >
                          <Plus className="w-3 h-3" /> {skill}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Interests Section */}
                  <div className="pt-4 border-t border-white/10">
                    <label className="block text-sm font-bold text-white/90 mb-1.5 uppercase tracking-wide">Your Interests</label>
                    <div className="flex gap-2 mb-3">
                      <input 
                        type="text" 
                        value={interestInput}
                        onChange={(e) => setInterestInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addInterest(interestInput))}
                        className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-white placeholder-white/40 focus:outline-none focus:border-[#ffcc00] focus:ring-1 focus:ring-[#ffcc00] transition-all"
                        placeholder="Type an interest and press Enter"
                      />
                      <button 
                        onClick={() => addInterest(interestInput)}
                        className="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 hover:bg-white/20 text-white transition-colors flex items-center justify-center"
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>
                    
                    {/* Selected Interests Chips */}
                    <div className="flex flex-wrap gap-2 mb-3">
                      {formData.interests.map((interest) => (
                        <span key={interest} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#207ae2]/30 text-blue-200 border border-blue-400/30 font-semibold text-sm">
                          {interest}
                          <button onClick={() => removeInterest(interest)} className="hover:text-white transition-colors">
                            <X className="w-4 h-4" />
                          </button>
                        </span>
                      ))}
                    </div>
                    
                    {/* Quick Add Interests */}
                    <div className="flex flex-wrap gap-2">
                      {quickInterests.filter(i => !formData.interests.includes(i)).map((interest) => (
                        <button 
                          key={interest}
                          onClick={() => addInterest(interest)}
                          className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 hover:bg-white/15 text-white/70 hover:text-white text-xs font-semibold transition-colors flex items-center gap-1"
                        >
                          <Plus className="w-3 h-3" /> {interest}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <button 
                    onClick={handleBack}
                    className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 transition-colors flex items-center gap-2"
                  >
                    <ArrowLeft className="w-5 h-5" /> Back
                  </button>
                  <button 
                    onClick={handleNext}
                    className="px-8 py-3 rounded-xl bg-gradient-to-r from-[#ffcc00] to-[#ffd900] text-[#092c5c] font-black hover:scale-[1.02] transition-transform shadow-[0_0_15px_rgba(255,204,0,0.3)] flex items-center gap-2"
                  >
                    Next Step <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                variants={slideVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-3xl font-bold text-[#ffcc00] mb-2 drop-shadow-[0_2px_4px_rgba(9,44,92,0.4)]">Your Goal</h2>
                  <p className="text-white/80 font-medium">What's the ultimate objective you want SENSAI to help with?</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-white/90 mb-1.5 uppercase tracking-wide">What are you trying to achieve?</label>
                    <textarea 
                      value={formData.goal}
                      onChange={(e) => updateForm('goal', e.target.value)}
                      rows={5}
                      className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#ffcc00] focus:ring-1 focus:ring-[#ffcc00] transition-all resize-none"
                      placeholder="e.g. I want to transition from frontend development to full-stack and land a role at a tech startup within 6 months..."
                    />
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <button 
                    onClick={handleBack}
                    className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 transition-colors flex items-center gap-2"
                  >
                    <ArrowLeft className="w-5 h-5" /> Back
                  </button>
                  <button 
                    onClick={() => {
                      // Combine skills and interests to track them all
                      const trackedItems = Array.from(new Set([...formData.skills, ...formData.interests]));
                      // Default to some sample skills if user didn't enter any
                      const finalSkills = trackedItems.length > 0 ? trackedItems : ['React', 'JavaScript', 'Node.js'];
                      
                      initializeSkills(finalSkills);
                      if (onComplete) onComplete();
                    }}
                    className="px-8 py-3 rounded-xl bg-gradient-to-r from-[#ffcc00] to-[#ffd900] text-[#092c5c] font-black hover:scale-[1.02] transition-transform shadow-[0_0_15px_rgba(255,204,0,0.3)] flex items-center gap-2"
                  >
                    Complete <Check className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
