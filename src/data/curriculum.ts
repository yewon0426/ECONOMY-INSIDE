import { EpisodeData, EpisodeId, StoryData } from '../types/economy';
import { EPISODE_1_STORIES } from './episode1';
import { EPISODE_2_STORIES } from './episode2';

export const EPISODES: Record<EpisodeId, EpisodeData> = {
  ep1: {
    id: 'ep1',
    label: 'EPISODE 01',
    title: '세상은 어떻게 내 지갑을 열까?',
    subtitle: '돈, 소비, 기업, 알고리즘에 숨겨진 경제 이야기',
    themeSummary: '일상 속 소비와 기업의 경제 전략',
    durationLabel: '50 MIN',
    storyCountLabel: '7 STORIES',
    accent: '#F8CF54',
    stories: EPISODE_1_STORIES,
  },
  ep2: {
    id: 'ep2',
    label: 'EPISODE 02',
    title: '미래의 나는 어떻게 살아갈까?',
    subtitle: 'AI 시대의 직업, 월급, 금융, 주거, 경제적 행복',
    themeSummary: '성인이 된 이후 경험할 경제적 선택과 사회 변화',
    durationLabel: '50 MIN',
    storyCountLabel: '7 STORIES',
    accent: '#A8D7F5',
    stories: EPISODE_2_STORIES,
  },
};

export const EPISODE_LIST: EpisodeData[] = [EPISODES.ep1, EPISODES.ep2];

export const ALL_STORIES: StoryData[] = [
  ...EPISODE_1_STORIES,
  ...EPISODE_2_STORIES,
];

export const STEP_META = [
  { key: 'hook', stepNumber: '01', label: 'HOOK', title: '궁금증 유발' },
  { key: 'guess', stepNumber: '02', label: 'GUESS', title: '여러분의 생각은?' },
  { key: 'reveal', stepNumber: '03', label: 'REVEAL', title: '숨겨진 이야기' },
  { key: 'economy', stepNumber: '04', label: 'ECONOMY', title: '경제학자의 시선' },
  { key: 'takeaway', stepNumber: '05', label: 'TAKEAWAY', title: '오늘의 경제 한 줄' },
] as const;

export function getStory(episodeId: EpisodeId, storyIndex: number): StoryData {
  const ep = EPISODES[episodeId];
  const clamped = Math.max(0, Math.min(ep.stories.length - 1, storyIndex));
  return ep.stories[clamped];
}
