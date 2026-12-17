export type EpisodeId = 'ep1' | 'ep2';

export type StepIndex = 0 | 1 | 2 | 3 | 4;

export type AccentColor =
  | '#F8CF54' // Yellow
  | '#A8D7F5' // Sky Blue
  | '#9EDDD3' // Mint
  | '#F7B4C8' // Pink
  | '#C5BAF4' // Lavender
  | '#BCE3B0' // Green
  | '#F6B17D'; // Orange

export type SimulationId =
  | 'ep1-s1-delivery'
  | 'ep1-s2-scale'
  | 'ep1-s3-scarcity'
  | 'ep1-s4-subscription'
  | 'ep1-s5-attention'
  | 'ep1-s6-freemium'
  | 'ep1-s7-oneplusone'
  | 'ep2-s1-ai-tasks'
  | 'ep2-s2-salary-budget'
  | 'ep2-s3-compound'
  | 'ep2-s4-housing'
  | 'ep2-s5-stocks'
  | 'ep2-s6-money-supply'
  | 'ep2-s7-work-life';

export interface GuessOption {
  id: 'A' | 'B' | 'C';
  label: string;
  sublabel: string;
}

export interface RevealFact {
  label: string;
  value: string;
  detail: string;
}

export interface TeacherScript {
  opening: string;
  dailyQuestion: string;
  expectedAnswers: string[];
  teacherReaction: string;
  caseExplanation: string;
  principleExplanation: string;
  visualGuide: string;
  cautionNote: string;
  curriculumLink: string;
  closingBridge: string;
}

export interface StoryData {
  id: string;
  episodeId: EpisodeId;
  number: number; // 1..7
  title: string;
  subtitle: string;
  accent: AccentColor;
  durationMinutes: number;
  simulationId: SimulationId;
  simulationPlacement: 'reveal' | 'economy';
  nextStepLabels: [string, string, string, string]; // Labels for buttons advancing from step 0->1, 1->2, 2->3, 3->4
  hook: {
    questionTitle: string;
    scenario: string[];
    callout: string;
    teacherPrompt: string;
  };
  guess: {
    prompt: string;
    hint: string;
    options: GuessOption[];
    openDiscussionPrompt: string;
  };
  reveal: {
    badgeText: string; // e.g. "가상 주문 사례 비교" or "실제 구조 해부"
    headline: string;
    twist: string;
    facts: RevealFact[];
    sourceNote: string;
  };
  economy: {
    conceptTitle: string;
    definition: string;
    mechanism: string[];
    stakeholders: { role: string; interest: string }[];
    misconception: string;
    textbookConnection: string[];
  };
  takeaway: {
    oneLiner: string;
    realLifeTip: string;
    extraThought: string;
    nextTeaser: string;
  };
  teacherScript: TeacherScript;
}

export interface EpisodeData {
  id: EpisodeId;
  label: string;
  title: string;
  subtitle: string;
  themeSummary: string;
  durationLabel: string;
  storyCountLabel: string;
  accent: AccentColor;
  stories: StoryData[];
}

export interface SavedProgress {
  episodeId: EpisodeId;
  storyIndex: number;
  stepIndex: StepIndex;
  updatedAt: number;
}
