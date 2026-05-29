import { create } from 'zustand';

export type FreshnessLabel = 'Fresh' | 'Aging' | 'Stale';

export interface Skill {
  id: string;
  name: string;
  proficiency: number;
  last_used_at: string;
  decay_rate_days: number;
  decay_score: number;
  freshness_label: FreshnessLabel;
  days_since_used: number;
}

interface DashboardState {
  skills: Skill[];
  selected_skill_id: string | null;
  panel_open: boolean;
  panel_tab: "detail" | "revision" | "mock_interview" | "challenge";
  revision_unlocked: boolean;
  
  mock_interview_questions: any[];
  mock_interview_answers: any[];
  mock_interview_result: any | null;
  challenge_result: any | null;
  
  filter: "all" | "fresh" | "aging" | "stale";
  github_sync_status: "idle" | "syncing" | "done" | "error";
  
  coaching_feedback: any | null;
  is_loading_coaching: boolean;
  is_loading_revision: boolean;
  is_loading_mock: boolean;
  is_loading_challenge: boolean;

  // Actions
  initializeSkills: (skillNames: string[]) => void;
  selectSkill: (id: string | null) => void;
  setPanelTab: (tab: "detail" | "revision" | "mock_interview" | "challenge") => void;
  setFilter: (filter: "all" | "fresh" | "aging" | "stale") => void;
  closePanel: () => void;
  
  // Mock API Actions
  fetchCoachingFeedback: (skill: Skill) => Promise<void>;
  unlockRevision: (skill: Skill) => Promise<void>;
  startMockInterview: (skill: Skill) => Promise<void>;
  submitMockAnswers: (answers: string[]) => Promise<void>;
  generateChallenge: (skill: Skill, useWeakSpots?: boolean) => Promise<void>;
  syncGitHub: () => Promise<void>;
  completeChallenge: (skillId: string) => void;
}

// Utility to recalculate computed fields
const recalculateSkills = (skills: any[]): Skill[] => {
  const now = new Date();
  return skills.map(skill => {
    const lastUsed = new Date(skill.last_used_at);
    const diffTime = Math.abs(now.getTime() - lastUsed.getTime());
    const daysSinceUsed = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    const decayScore = Math.max(0, Math.round(100 - ((daysSinceUsed / skill.decay_rate_days) * 100)));
    
    let freshness: FreshnessLabel = 'Stale';
    if (decayScore >= 70) freshness = 'Fresh';
    else if (decayScore >= 40) freshness = 'Aging';

    return {
      ...skill,
      days_since_used: daysSinceUsed,
      decay_score: decayScore,
      freshness_label: freshness,
    };
  });
};

export const useStore = create<DashboardState>((set, get) => ({
  skills: [],
  selected_skill_id: null,
  panel_open: false,
  panel_tab: "detail",
  revision_unlocked: false,
  
  mock_interview_questions: [],
  mock_interview_answers: [],
  mock_interview_result: null,
  challenge_result: null,
  
  filter: "all",
  github_sync_status: "idle",
  
  coaching_feedback: null,
  is_loading_coaching: false,
  is_loading_revision: false,
  is_loading_mock: false,
  is_loading_challenge: false,

  initializeSkills: (skillNames: string[]) => {
    const now = new Date();
    // Create diverse initial mock data so we can see all states (Fresh, Aging, Stale)
    const baseSkills = skillNames.map((name, i) => {
      let daysAgo = 5;
      let decayRate = 30; // default decay rate
      
      // Force some variety based on index
      if (i % 3 === 1) { daysAgo = 20; decayRate = 30; } // Aging
      if (i % 3 === 2) { daysAgo = 40; decayRate = 30; } // Stale

      const lastUsed = new Date(now);
      lastUsed.setDate(now.getDate() - daysAgo);

      return {
        id: `skill-${i}-${Date.now()}`,
        name,
        proficiency: Math.floor(Math.random() * 3) + 3, // 3 to 5
        last_used_at: lastUsed.toISOString(),
        decay_rate_days: decayRate, // Prompt A mock value
      };
    });

    set({ skills: recalculateSkills(baseSkills) });
  },

  selectSkill: (id) => {
    set({ 
      selected_skill_id: id, 
      panel_open: !!id,
      panel_tab: "detail",
      coaching_feedback: null,
      revision_unlocked: false,
      mock_interview_result: null,
      challenge_result: null
    });
    
    const skill = get().skills.find(s => s.id === id);
    if (skill && (skill.freshness_label === 'Aging' || skill.freshness_label === 'Stale')) {
      get().fetchCoachingFeedback(skill);
    }
  },

  setPanelTab: (tab) => set({ panel_tab: tab }),
  setFilter: (filter) => set({ filter }),
  closePanel: () => set({ panel_open: false, selected_skill_id: null }),

  fetchCoachingFeedback: async (skill) => {
    set({ is_loading_coaching: true });
    // Mock network delay
    await new Promise(r => setTimeout(r, 1200));
    
    const mockFeedback = {
      urgency: skill.freshness_label === 'Stale' ? 'Critical' : 'Moderate',
      headline: `Your ${skill.name} skill is ${skill.freshness_label.toLowerCase()} — recruiters will notice.`,
      losing: `You are losing syntax fluency and structural recall in ${skill.name}.`,
      fix: `Rebuild a basic CRUD component in ${skill.name} without looking up the docs.`,
      hours: skill.freshness_label === 'Stale' ? 4 : 2,
      market: `${skill.name} demand remains exceptionally high for mid-level roles.`
    };
    
    set({ coaching_feedback: mockFeedback, is_loading_coaching: false });
  },

  unlockRevision: async (skill) => {
    set({ is_loading_revision: true, panel_tab: "revision" });
    await new Promise(r => setTimeout(r, 1500));
    set({ revision_unlocked: true, is_loading_revision: false });
  },

  startMockInterview: async (skill) => {
    set({ is_loading_mock: true, panel_tab: "mock_interview", mock_interview_result: null, mock_interview_answers: [] });
    await new Promise(r => setTimeout(r, 1500));
    
    set({ 
      is_loading_mock: false,
      mock_interview_questions: Array.from({length: 10}).map((_, i) => ({
        id: i,
        question: `Explain a core concept related to ${skill.name} (Question ${i + 1}/10)`,
      }))
    });
  },

  submitMockAnswers: async (answers) => {
    set({ is_loading_mock: true });
    await new Promise(r => setTimeout(r, 2000));
    
    const score = Math.floor(Math.random() * 40) + 50; // Random score 50-90
    set({ 
      is_loading_mock: false,
      mock_interview_result: {
        score,
        strong_areas: ["Syntax fundamentals", "Basic architecture"],
        weak_spots: ["Advanced performance tuning", "Edge case handling"],
        breakdown: answers.map((a, i) => ({
          question_id: i,
          status: Math.random() > 0.3 ? "correct" : "incorrect",
          explanation: "Feedback based on the simulated AI evaluation."
        }))
      }
    });
  },

  generateChallenge: async (skill, useWeakSpots = false) => {
    set({ is_loading_challenge: true, panel_tab: "challenge" });
    await new Promise(r => setTimeout(r, 2000));
    
    set({ 
      is_loading_challenge: false,
      challenge_result: {
        title: `${skill.name} Quick Reactivator Project`,
        one_liner: "Build a highly-concurrent data aggregator to prove you haven't lost your edge.",
        why: "This demonstrates system design readiness which is a strong recruiter signal.",
        tech_stack: [skill.name, "TypeScript", "Vite", "Tailwind"],
        folder_structure: `src/\n  components/\n  utils/\n  index.ts`,
        bullet: `• Engineered a resilient ${skill.name} aggregator improving processing reliability by 40%`,
        stretch: "Add end-to-end testing."
      }
    });
  },

  syncGitHub: async () => {
    set({ github_sync_status: "syncing" });
    await new Promise(r => setTimeout(r, 2500)); // 2.5s simulated sync
    
    // Simulate updating all skills to be fresher
    const { skills } = get();
    const now = new Date();
    
    const updatedSkills = skills.map(skill => {
      // 50% chance a skill was found in GitHub sync
      if (Math.random() > 0.5) {
        return { ...skill, last_used_at: now.toISOString() };
      }
      return skill;
    });

    set({ skills: recalculateSkills(updatedSkills), github_sync_status: "done" });
    setTimeout(() => set({ github_sync_status: "idle" }), 3000);
  },

  completeChallenge: (skillId) => {
    const { skills } = get();
    const now = new Date();
    const updatedSkills = skills.map(s => 
      s.id === skillId ? { ...s, last_used_at: now.toISOString() } : s
    );
    set({ 
      skills: recalculateSkills(updatedSkills),
      panel_open: false,
      selected_skill_id: null 
    });
  }
}));
