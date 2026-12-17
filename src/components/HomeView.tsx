import React from 'react';
import {
  Play,
  BookOpen,
  Maximize2,
  Minimize2,
  RotateCcw,
  ArrowRight,
  Compass,
} from 'lucide-react';
import { EPISODE_LIST, getStory, STEP_META } from '../data/curriculum';
import { EpisodeId, SavedProgress, StepIndex } from '../types/economy';

interface HomeViewProps {
  savedProgress: SavedProgress | null;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onStartStory: (episodeId: EpisodeId, storyIndex: number, stepIndex?: StepIndex) => void;
  onOpenToc: () => void;
  onOpenGuide: () => void;
  onResetProgress: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  savedProgress,
  isFullscreen,
  onToggleFullscreen,
  onStartStory,
  onOpenToc,
  onOpenGuide,
  onResetProgress,
}) => {
  const resumeStory = savedProgress
    ? getStory(savedProgress.episodeId, savedProgress.storyIndex)
    : null;

  return (
    <div className="min-h-screen bg-[#FFF5DF] text-[#222222] flex flex-col">
      {/* 3-Zone Top Bar */}
      <header className="w-full border-b-[3px] border-[#222222] bg-[#FFFDF7] px-6 md:px-10 py-3.5 flex items-center justify-between gap-8">
        <span className="font-display text-xl md:text-2xl font-extrabold tracking-tight whitespace-nowrap shrink-0">
          ECONOMY INSIDE
        </span>

        <nav
          aria-label="주요 메뉴"
          className="hidden md:flex items-center gap-6 text-sm font-bold"
        >
          <button
            type="button"
            onClick={() => onStartStory('ep1', 0, 0)}
            className="hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
          >
            1차시 시작
          </button>
          <button
            type="button"
            onClick={() => onStartStory('ep2', 0, 0)}
            className="hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
          >
            2차시 시작
          </button>
          <button
            type="button"
            onClick={onOpenToc}
            className="hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
          >
            전체 목차
          </button>
          <button
            type="button"
            onClick={onOpenGuide}
            className="hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
          >
            교사용 안내
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? '전체 화면 종료' : '전체 화면 전환'}
            className="nb-btn px-4 py-2 rounded-xl bg-[#F8CF54] text-xs md:text-sm font-black flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="w-4 h-4" />
                <span>창 모드</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-4 h-4" />
                <span>전체 화면</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Magazine Cover */}
      <main className="flex-1 w-full max-w-[1440px] mx-auto px-5 md:px-10 py-6 md:py-8 flex flex-col justify-between gap-6">
        {/* Hero Masthead + Cover Graphic */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 bg-[#FFFDF7] nb-card rounded-3xl p-6 md:p-8 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="text-xs md:text-sm font-extrabold tracking-wide text-[#222222]/75">
                고등학교 1학년 통합사회2 방과후 경제 교양 · 전자칠판 스토리텔링 수업 · 총 2차시 (14편)
              </div>
              <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight leading-[1.08] text-[#222222]">
                ECONOMY INSIDE
                <span className="block text-2xl sm:text-3xl xl:text-4xl mt-2 font-black">
                  교과서 밖, 진짜 경제 이야기.
                </span>
              </h1>
              <p className="text-base md:text-lg font-bold text-[#222222]/85 max-w-2xl leading-relaxed pt-1">
                우리가 매일 하는 선택에는 경제가 숨어 있다. 당신의 소비, 취향, 알고리즘, 그리고 미래까지.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-6">
              <button
                type="button"
                onClick={() => onStartStory('ep1', 0, 0)}
                className="nb-btn px-6 py-3.5 rounded-xl bg-[#222222] text-[#F8CF54] text-base font-black flex items-center gap-2.5 cursor-pointer"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>EPISODE 01부터 수업 시작</span>
              </button>
              <button
                type="button"
                onClick={onOpenToc}
                className="nb-btn px-5 py-3.5 rounded-xl bg-[#FFFFFF] text-[#222222] text-sm md:text-base font-extrabold flex items-center gap-2 cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>전체 목차 (14편)</span>
              </button>
              <button
                type="button"
                onClick={onOpenGuide}
                className="nb-btn px-5 py-3.5 rounded-xl bg-[#9EDDD3] text-[#222222] text-sm md:text-base font-extrabold flex items-center gap-2 cursor-pointer"
              >
                <Compass className="w-4 h-4" />
                <span>교사용 진행 안내</span>
              </button>
            </div>
          </div>

          {/* Right Editorial Spotlight / Resume Card */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {savedProgress && resumeStory ? (
              <div className="flex-1 bg-[#C5BAF4] nb-card rounded-3xl p-6 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-black tracking-wider text-[#222222]/80">
                    RESUME · 마지막 학습 위치
                  </div>
                  <h2 className="text-xl font-black mt-2 leading-snug">
                    {savedProgress.episodeId === 'ep1' ? 'EPISODE 01' : 'EPISODE 02'} · STORY 0{resumeStory.number}
                  </h2>
                  <p className="text-base font-extrabold mt-1 text-[#222222]">
                    {resumeStory.title}
                  </p>
                  <p className="text-sm font-bold text-[#222222]/80 mt-2">
                    현재 단계: {STEP_META[savedProgress.stepIndex].stepNumber}. {STEP_META[savedProgress.stepIndex].title}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 pt-5">
                  <button
                    type="button"
                    onClick={() =>
                      onStartStory(
                        savedProgress.episodeId,
                        savedProgress.storyIndex,
                        savedProgress.stepIndex
                      )
                    }
                    className="flex-1 nb-btn px-4 py-3 rounded-xl bg-[#222222] text-[#FFF5DF] text-sm font-black flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>이어하기</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onResetProgress}
                    aria-label="저장된 학습 위치 초기화"
                    title="학습 기록 초기화"
                    className="nb-btn p-3 rounded-xl bg-[#FFFDF7] text-[#222222] cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex-1 bg-[#F7B4C8] nb-card rounded-3xl p-6 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-black tracking-wider text-[#222222]/80">
                    CLASSROOM EDITION · 2 × 50 MIN
                  </div>
                  <h2 className="text-2xl font-black mt-2 leading-tight">
                    시험 끝난 교실,
                    <br />
                    질문으로 여는 경제
                  </h2>
                  <p className="text-sm font-bold text-[#222222]/85 mt-3 leading-relaxed">
                    학생 개별 기기 없이 전자칠판 하나로 진행합니다. 손들기 예측, 실시간 시뮬레이션, 10단계 교사용 대본이 모두 내장되어 있습니다.
                  </p>
                </div>
                <div className="pt-4 border-t-2 border-[#222222]/20 text-xs font-extrabold">
                  HOOK → GUESS → REVEAL → ECONOMY → TAKEAWAY
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Two Large Episode Selection Cards */}
        <section
          aria-label="에피소드 선택"
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch"
        >
          {EPISODE_LIST.map((ep) => (
            <article
              key={ep.id}
              className="nb-card rounded-3xl p-6 flex flex-col justify-between gap-5"
              style={{ backgroundColor: ep.accent }}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-black tracking-wider text-[#222222]/80">
                    {ep.label} · {ep.storyCountLabel} · {ep.durationLabel}
                  </div>
                  <h2 className="text-2xl md:text-3xl font-black mt-1 text-[#222222]">
                    {ep.title}
                  </h2>
                  <p className="text-sm md:text-base font-bold text-[#222222]/85 mt-1">
                    {ep.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onStartStory(ep.id, 0, 0)}
                  className="nb-btn px-4 py-2.5 rounded-xl bg-[#222222] text-[#FFF5DF] text-sm font-black flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer self-start"
                >
                  <span>시작하기</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Direct story jump grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {ep.stories.map((story, idx) => (
                  <button
                    key={story.id}
                    type="button"
                    onClick={() => onStartStory(ep.id, idx, 0)}
                    className="text-left px-2.5 py-2 rounded-xl bg-[#FFFDF7] border-2 border-[#222222] hover:bg-[#222222] hover:text-[#FFF5DF] transition-colors flex items-center gap-2 cursor-pointer group"
                  >
                    <span className="font-mono-num text-xs font-black w-6 h-6 rounded-md bg-[#FFF5DF] text-[#222222] border border-[#222222] flex items-center justify-center shrink-0">
                      0{story.number}
                    </span>
                    <span className="text-[13px] font-extrabold leading-tight truncate">
                      {story.title}
                    </span>
                  </button>
                ))}
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
};
