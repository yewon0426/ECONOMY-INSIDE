import React, { useState, useEffect } from 'react';
import {
  Home,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  FileText,
  Maximize2,
  Minimize2,
  Layers,
  Plus,
  Minus,
  AlertCircle,
  BookMarked,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { EPISODES, STEP_META } from '../data/curriculum';
import { EpisodeId, StepIndex, StoryData } from '../types/economy';
import { StoryIllustration } from './StoryIllustrations';
import { SimulationRegistry } from './simulations/SimulationRegistry';

interface StoryStageProps {
  episodeId: EpisodeId;
  storyIndex: number;
  stepIndex: StepIndex;
  story: StoryData;
  isFullscreen: boolean;
  isScriptOpen: boolean;
  onGoHome: () => void;
  onSelectEpisode: (ep: EpisodeId) => void;
  onOpenToc: () => void;
  onToggleScript: () => void;
  onToggleFullscreen: () => void;
  onChangeStep: (step: StepIndex) => void;
  onPrevStory: () => void;
  onNextStory: () => void;
  onReplayStory: () => void;
}

export const StoryStage: React.FC<StoryStageProps> = ({
  episodeId,
  storyIndex,
  stepIndex,
  story,
  isFullscreen,
  isScriptOpen,
  onGoHome,
  onSelectEpisode,
  onOpenToc,
  onToggleScript,
  onToggleFullscreen,
  onChangeStep,
  onPrevStory,
  onNextStory,
  onReplayStory,
}) => {
  // Classroom hand-raise voting state for Step 2 (GUESS), reset on story change
  const [votes, setVotes] = useState<Record<string, number>>({ A: 0, B: 0, C: 0 });
  const [highlightedOption, setHighlightedOption] = useState<string | null>(null);

  useEffect(() => {
    setVotes({ A: 0, B: 0, C: 0 });
    setHighlightedOption(null);
  }, [story.id]);

  const episode = EPISODES[episodeId];
  const globalStoryNumber = (episodeId === 'ep1' ? 0 : 7) + storyIndex + 1;
  const isFirstStoryOverall = episodeId === 'ep1' && storyIndex === 0;
  const isLastStoryOverall = episodeId === 'ep2' && storyIndex === 6;

  const adjustVote = (id: string, delta: number) => {
    setVotes((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + delta),
    }));
  };

  const handlePrimaryAdvance = () => {
    if (stepIndex < 4) {
      onChangeStep((stepIndex + 1) as StepIndex);
    } else if (!isLastStoryOverall) {
      onNextStory();
    } else {
      onGoHome();
    }
  };

  const handlePrevStep = () => {
    if (stepIndex > 0) {
      onChangeStep((stepIndex - 1) as StepIndex);
    } else if (!isFirstStoryOverall) {
      onPrevStory();
    }
  };

  const nextButtonText =
    stepIndex !== 4
      ? story.nextStepLabels[stepIndex]
      : isLastStoryOverall
        ? '수업 마치고 홈으로'
        : '다음 이야기로';

  return (
    <div className="min-h-screen bg-[#FFF5DF] text-[#222222] flex flex-col">
      {/* Top Navigation & Episode/Story Context */}
      <header className="w-full border-b-[3px] border-[#222222] bg-[#FFFDF7] px-4 md:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onGoHome}
            className="nb-btn px-3 py-1.5 rounded-lg bg-[#FFFFFF] text-xs md:text-sm font-black flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <Home className="w-4 h-4" />
            <span>홈</span>
          </button>
          <button
            type="button"
            onClick={() => onSelectEpisode(episodeId === 'ep1' ? 'ep2' : 'ep1')}
            className="nb-btn px-3 py-1.5 rounded-lg bg-[#FFF5DF] text-xs md:text-sm font-extrabold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            title="다른 에피소드로 전환"
          >
            <Layers className="w-4 h-4" />
            <span>에피소드 선택 ({episodeId === 'ep1' ? 'EP2로' : 'EP1로'})</span>
          </button>
          <button
            type="button"
            onClick={onOpenToc}
            className="nb-btn px-3 py-1.5 rounded-lg bg-[#FFFFFF] text-xs md:text-sm font-extrabold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <BookOpen className="w-4 h-4" />
            <span>전체 목차</span>
          </button>
        </div>

        {/* Center Story Title Banner */}
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className="font-mono-num text-xs font-black px-2.5 py-1 rounded-md border-2 border-[#222222] shrink-0"
            style={{ backgroundColor: story.accent }}
          >
            {episode.label} · STORY 0{story.number}/07
          </span>
          <h1 className="text-sm md:text-lg font-black truncate">
            {story.title}
          </h1>
        </div>

        {/* Right Classroom Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onReplayStory}
            className="nb-btn px-3 py-1.5 rounded-lg bg-[#FFFFFF] text-xs md:text-sm font-extrabold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" />
            <span>다시 보기</span>
          </button>
          <button
            type="button"
            onClick={onToggleScript}
            className={`nb-btn px-3.5 py-1.5 rounded-lg text-xs md:text-sm font-black flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              isScriptOpen
                ? 'bg-[#222222] text-[#F8CF54]'
                : 'bg-[#F8CF54] text-[#222222]'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>교사용 대본</span>
          </button>
          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? '전체 화면 종료' : '전체 화면'}
            className="nb-btn px-3 py-1.5 rounded-lg bg-[#A8D7F5] text-xs md:text-sm font-black flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="w-4 h-4" />
                <span className="hidden sm:inline">창 모드</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-4 h-4" />
                <span className="hidden sm:inline">전체 화면</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Content Stage */}
      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 md:px-10 py-4 md:py-5 flex flex-col justify-center">
        {/* STEP 1: HOOK */}
        {stepIndex === 0 && (
          <section
            aria-label="STEP 1 궁금증 유발"
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
          >
            <div
              className="lg:col-span-7 nb-card rounded-3xl p-6 md:p-8 flex flex-col justify-between gap-5"
              style={{ backgroundColor: story.accent }}
            >
              <div className="space-y-4">
                <div className="text-xs md:text-sm font-black tracking-wider text-[#222222]/80">
                  STEP 01 · HOOK · 궁금증 유발
                </div>
                <h2 className="font-display text-2xl sm:text-3xl xl:text-4xl font-black leading-tight text-[#222222]">
                  {story.hook.questionTitle}
                </h2>
                <div className="space-y-2.5 pt-1">
                  {story.hook.scenario.map((line, i) => (
                    <p
                      key={i}
                      className="text-base md:text-xl font-bold leading-relaxed text-[#222222]"
                    >
                      {line}
                    </p>
                  ))}
                </div>
              </div>

              <div className="bg-[#FFFDF7] border-2 border-[#222222] rounded-2xl p-4 md:p-5 space-y-2">
                <div className="text-xs font-black text-[#222222]/70">
                  오늘의 질문 포인트
                </div>
                <p className="text-base md:text-lg font-black text-[#222222]">
                  "{story.hook.teacherPrompt}"
                </p>
                <p className="text-sm font-bold text-[#222222]/80">
                  {story.hook.callout}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#FFFDF7] nb-card rounded-3xl p-5 flex flex-col justify-between gap-4">
              <div className="flex-1 min-h-[240px]">
                <StoryIllustration storyId={story.id} accent={story.accent} />
              </div>
              <div className="p-3.5 rounded-xl bg-[#FFF5DF] border-2 border-[#222222] text-sm font-extrabold text-center">
                STORY 0{story.number}. {story.title} — {story.subtitle}
              </div>
            </div>
          </section>
        )}

        {/* STEP 2: GUESS */}
        {stepIndex === 1 && (
          <section
            aria-label="STEP 2 여러분의 생각은"
            className="space-y-5"
          >
            <div className="bg-[#FFFDF7] nb-card rounded-3xl p-6 md:p-7">
              <div className="text-xs md:text-sm font-black tracking-wider text-[#222222]/70">
                STEP 02 · GUESS · 손들기 예측 &amp; 의견 나누기 (정답 비공개)
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-black mt-1.5 text-[#222222]">
                {story.guess.prompt}
              </h2>
              <p className="text-sm md:text-base font-bold text-[#222222]/75 mt-1.5">
                {story.guess.hint}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
              {story.guess.options.map((opt) => {
                const isSelected = highlightedOption === opt.id;
                const count = votes[opt.id] || 0;
                return (
                  <div
                    key={opt.id}
                    className={`nb-card rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors ${
                      isSelected ? 'bg-[#F8CF54]' : 'bg-[#FFFDF7]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setHighlightedOption(isSelected ? null : opt.id)
                      }
                      className="text-left space-y-2.5 cursor-pointer"
                    >
                      <span
                        className="font-mono-num inline-flex w-10 h-10 rounded-xl border-2 border-[#222222] items-center justify-center text-lg font-black text-[#222222]"
                        style={{ backgroundColor: story.accent }}
                      >
                        {opt.id}
                      </span>
                      <h3 className="text-lg md:text-xl font-black leading-snug text-[#222222]">
                        {opt.label}
                      </h3>
                      <p className="text-sm font-bold text-[#222222]/75">
                        {opt.sublabel}
                      </p>
                    </button>

                    <div className="flex items-center justify-between pt-3 border-t-2 border-[#222222]/15">
                      <span className="text-xs font-extrabold text-[#222222]/75">
                        우리 반 손들기 기록
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => adjustVote(opt.id, -1)}
                          aria-label={`${opt.id} 선택지 인원 1명 빼기`}
                          className="w-8 h-8 rounded-lg border-2 border-[#222222] bg-[#FFF5DF] flex items-center justify-center cursor-pointer hover:bg-[#FFFFFF]"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-mono-num text-base font-black w-8 text-center">
                          {count}
                        </span>
                        <button
                          type="button"
                          onClick={() => adjustVote(opt.id, 1)}
                          aria-label={`${opt.id} 선택지 인원 1명 더하기`}
                          className="w-8 h-8 rounded-lg border-2 border-[#222222] bg-[#222222] text-[#FFF5DF] flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              className="nb-card-sm rounded-2xl p-4 md:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              style={{ backgroundColor: story.accent }}
            >
              <span className="text-xs font-black px-2.5 py-1 rounded-md bg-[#222222] text-[#FFF5DF] self-start sm:self-center shrink-0">
                자유 의견 질문
              </span>
              <p className="text-base md:text-lg font-black text-[#222222] flex-1">
                {story.guess.openDiscussionPrompt}
              </p>
            </div>
          </section>
        )}

        {/* STEP 3: REVEAL */}
        {stepIndex === 2 && (
          <section
            aria-label="STEP 3 숨겨진 이야기"
            className="space-y-5"
          >
            <div
              className="nb-card rounded-3xl p-5 md:p-6 space-y-2"
              style={{ backgroundColor: story.accent }}
            >
              <div className="text-xs font-black tracking-wider text-[#222222]/80">
                STEP 03 · REVEAL · {story.reveal.badgeText}
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-black text-[#222222] leading-tight">
                {story.reveal.headline}
              </h2>
              <p className="text-base md:text-lg font-bold text-[#222222]/90 leading-relaxed">
                {story.reveal.twist}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {story.reveal.facts.map((fact, idx) => (
                <div
                  key={idx}
                  className="bg-[#FFFDF7] nb-card-sm rounded-2xl p-4 md:p-5 flex flex-col justify-between gap-2"
                >
                  <div>
                    <div className="text-xs font-extrabold text-[#222222]/70">
                      {fact.label}
                    </div>
                    <div className="text-lg md:text-xl font-black text-[#222222] mt-1">
                      {fact.value}
                    </div>
                  </div>
                  <p className="text-sm font-medium text-[#222222]/85 leading-relaxed">
                    {fact.detail}
                  </p>
                </div>
              ))}
            </div>

            {story.simulationPlacement === 'reveal' && (
              <SimulationRegistry simulationId={story.simulationId} />
            )}

            <p className="text-xs font-bold text-[#222222]/75 px-1">
              {story.reveal.sourceNote}
            </p>
          </section>
        )}

        {/* STEP 4: ECONOMY */}
        {stepIndex === 3 && (
          <section
            aria-label="STEP 4 경제학자의 시선"
            className="space-y-5"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-7 bg-[#FFFDF7] nb-card rounded-3xl p-5 md:p-6 space-y-4">
                <div>
                  <div className="text-xs font-black tracking-wider text-[#222222]/70">
                    STEP 04 · ECONOMY · 경제학자의 시선
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl font-black mt-1 text-[#222222]">
                    {story.economy.conceptTitle}
                  </h2>
                </div>
                <div className="p-4 rounded-2xl border-2 border-[#222222] bg-[#FFF5DF]">
                  <p className="text-base md:text-lg font-extrabold leading-relaxed text-[#222222]">
                    {story.economy.definition}
                  </p>
                </div>
                <ul className="space-y-2">
                  {story.economy.mechanism.map((m, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm md:text-base font-bold leading-relaxed"
                    >
                      <span
                        className="font-mono-num w-6 h-6 rounded-md border-2 border-[#222222] flex items-center justify-center text-xs font-black shrink-0 mt-0.5"
                        style={{ backgroundColor: story.accent }}
                      >
                        {idx + 1}
                      </span>
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-4">
                {/* Stakeholders */}
                <div className="bg-[#FFFDF7] nb-card-sm rounded-2xl p-4 space-y-2.5 flex-1">
                  <div className="text-xs font-black text-[#222222]/75">
                    경제 주체별 이해관계
                  </div>
                  <div className="space-y-2">
                    {story.economy.stakeholders.map((st) => (
                      <div
                        key={st.role}
                        className="p-2.5 rounded-xl bg-[#FFF5DF] border border-[#222222] text-xs md:text-sm"
                      >
                        <strong className="font-black mr-1.5">{st.role}:</strong>
                        <span className="font-medium">{st.interest}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Common Misconception & Curriculum Link */}
                <div className="bg-[#F7B4C8]/45 nb-card-sm rounded-2xl p-4 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-black">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>오해와 주의할 점</span>
                  </div>
                  <p className="text-xs md:text-sm font-bold leading-relaxed">
                    {story.economy.misconception}
                  </p>
                </div>

                <div className="bg-[#A8D7F5]/45 nb-card-sm rounded-2xl p-4 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-black">
                    <BookMarked className="w-4 h-4 shrink-0" />
                    <span>통합사회2 교과 개념 연결</span>
                  </div>
                  <div className="text-xs md:text-sm font-bold leading-relaxed">
                    {story.economy.textbookConnection.join(' · ')}
                  </div>
                </div>
              </div>
            </div>

            {story.simulationPlacement === 'economy' && (
              <SimulationRegistry simulationId={story.simulationId} />
            )}
          </section>
        )}

        {/* STEP 5: TAKEAWAY */}
        {stepIndex === 4 && (
          <section
            aria-label="STEP 5 오늘의 경제 한 줄"
            className="max-w-5xl mx-auto w-full space-y-5"
          >
            <div
              className="nb-card rounded-3xl p-8 md:p-10 text-center space-y-4"
              style={{ backgroundColor: story.accent }}
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-lg bg-[#222222] text-[#FFF5DF] text-xs font-black tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>STEP 05 · TAKEAWAY · 오늘의 경제 한 줄</span>
              </div>
              <h2 className="font-display text-2xl sm:text-4xl xl:text-5xl font-black leading-snug text-[#222222]">
                “{story.takeaway.oneLiner}”
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#FFFDF7] nb-card-sm rounded-2xl p-5 space-y-2">
                <div className="text-xs font-black text-[#222222]/70">
                  현실 생활 적용 팁
                </div>
                <p className="text-base md:text-lg font-bold leading-relaxed text-[#222222]">
                  {story.takeaway.realLifeTip}
                </p>
              </div>
              <div className="bg-[#FFFDF7] nb-card-sm rounded-2xl p-5 space-y-2">
                <div className="text-xs font-black text-[#222222]/70">
                  함께 남기는 생각거리
                </div>
                <p className="text-base md:text-lg font-bold leading-relaxed text-[#222222]">
                  {story.takeaway.extraThought}
                </p>
              </div>
            </div>

            <div className="bg-[#222222] text-[#FFF5DF] nb-card-sm rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-black text-[#F8CF54]">
                  {isLastStoryOverall ? '2차시 전체 수료!' : 'NEXT STORY BRIDGE'}
                </div>
                <p className="text-sm md:text-base font-bold">
                  {story.takeaway.nextTeaser}
                </p>
              </div>
              <button
                type="button"
                onClick={handlePrimaryAdvance}
                className="nb-btn px-5 py-3 rounded-xl bg-[#F8CF54] text-[#222222] text-sm md:text-base font-black flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{nextButtonText}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </section>
        )}
      </main>

      {/* Bottom Progress & Step Controls */}
      <footer className="w-full md:sticky md:bottom-0 z-30 border-t-[3px] border-[#222222] bg-[#FFFDF7] px-4 md:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Left: Overall progress + Prev/Next Story */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onPrevStory}
            disabled={isFirstStoryOverall}
            className="nb-btn px-3 py-2 rounded-lg bg-[#FFFFFF] text-xs font-extrabold flex items-center gap-1 cursor-pointer whitespace-nowrap"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>이전 스토리</span>
          </button>
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FFF5DF] border-2 border-[#222222]">
            <span className="text-xs font-extrabold">전체 진도</span>
            <span className="font-mono-num text-xs font-black">
              {globalStoryNumber} / 14
            </span>
          </div>
          <button
            type="button"
            onClick={onNextStory}
            disabled={isLastStoryOverall}
            className="nb-btn px-3 py-2 rounded-lg bg-[#FFFFFF] text-xs font-extrabold flex items-center gap-1 cursor-pointer whitespace-nowrap"
          >
            <span>다음 스토리</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Center: 5-Step Storyteller Indicator */}
        <div
          role="tablist"
          aria-label="스토리텔링 5단계"
          className="flex items-center gap-1.5"
        >
          {STEP_META.map((meta, idx) => {
            const active = stepIndex === idx;
            const visited = idx < stepIndex;
            return (
              <button
                key={meta.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChangeStep(idx as StepIndex)}
                className={`px-2.5 md:px-3.5 py-1.5 rounded-lg border-2 border-[#222222] text-xs font-black cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#222222] text-[#F8CF54]'
                    : visited
                      ? 'bg-[#BCE3B0] text-[#222222]'
                      : 'bg-[#FFF5DF] text-[#222222]/75 hover:bg-[#FFFFFF]'
                }`}
              >
                <span className="font-mono-num">{meta.stepNumber}</span>
                <span className="hidden lg:inline ml-1.5">{meta.title}</span>
              </button>
            );
          })}
        </div>

        {/* Right: Prev Step & Fun Primary Reveal CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handlePrevStep}
            disabled={stepIndex === 0 && isFirstStoryOverall}
            className="nb-btn px-3.5 py-2 rounded-xl bg-[#FFFFFF] text-xs md:text-sm font-extrabold flex items-center gap-1 cursor-pointer whitespace-nowrap"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>이전 단계</span>
          </button>
          <button
            type="button"
            onClick={handlePrimaryAdvance}
            className="nb-btn px-5 py-2.5 rounded-xl bg-[#222222] text-[#F8CF54] text-sm md:text-base font-black flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <span>{nextButtonText}</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </footer>
    </div>
  );
};
