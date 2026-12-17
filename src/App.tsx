import React, { useState, useEffect, useCallback } from 'react';
import { getStory } from './data/curriculum';
import { EpisodeId, SavedProgress, StepIndex } from './types/economy';
import { loadProgress, saveProgress, clearProgress } from './utils/storage';
import { HomeView } from './components/HomeView';
import { StoryStage } from './components/StoryStage';
import { TeacherScriptPanel } from './components/TeacherScriptPanel';
import { TocModal } from './components/TocModal';
import { TeacherGuideModal } from './components/TeacherGuideModal';

export default function App() {
  const [view, setView] = useState<'home' | 'stage'>('home');
  const [episodeId, setEpisodeId] = useState<EpisodeId>('ep1');
  const [storyIndex, setStoryIndex] = useState<number>(0);
  const [stepIndex, setStepIndex] = useState<StepIndex>(0);

  const [savedProgress, setSavedProgress] = useState<SavedProgress | null>(null);
  const [isScriptOpen, setIsScriptOpen] = useState<boolean>(false);
  const [isTocOpen, setIsTocOpen] = useState<boolean>(false);
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Initialize saved progress and optional ?autostart=1 parameter
  useEffect(() => {
    const loaded = loadProgress();
    if (loaded) {
      setSavedProgress(loaded);
    }

    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      if (loaded) {
        setEpisodeId(loaded.episodeId);
        setStoryIndex(loaded.storyIndex);
        setStepIndex(loaded.stepIndex);
      } else {
        setEpisodeId('ep1');
        setStoryIndex(0);
        setStepIndex(0);
      }
      setView('stage');
    }
  }, []);

  // Track Fullscreen API state changes
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if fullscreen is restricted in preview iframe
    }
  }, []);

  const navigateTo = useCallback(
    (ep: EpisodeId, sIdx: number, stIdx: StepIndex) => {
      const clampedStory = Math.max(0, Math.min(6, sIdx));
      const clampedStep = Math.max(0, Math.min(4, stIdx)) as StepIndex;
      setEpisodeId(ep);
      setStoryIndex(clampedStory);
      setStepIndex(clampedStep);
      setView('stage');
      saveProgress({
        episodeId: ep,
        storyIndex: clampedStory,
        stepIndex: clampedStep,
      });
      setSavedProgress(loadProgress());
    },
    []
  );

  const handleNextStory = useCallback(() => {
    if (storyIndex < 6) {
      navigateTo(episodeId, storyIndex + 1, 0);
    } else if (episodeId === 'ep1') {
      navigateTo('ep2', 0, 0);
    }
  }, [episodeId, storyIndex, navigateTo]);

  const handlePrevStory = useCallback(() => {
    if (storyIndex > 0) {
      navigateTo(episodeId, storyIndex - 1, 0);
    } else if (episodeId === 'ep2') {
      navigateTo('ep1', 6, 0);
    }
  }, [episodeId, storyIndex, navigateTo]);

  // Keyboard navigation for smartboard & wireless presenter
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        return;
      }
      if (isTocOpen || isGuideOpen) {
        if (e.key === 'Escape') {
          setIsTocOpen(false);
          setIsGuideOpen(false);
        }
        return;
      }
      if (view === 'stage') {
        if (e.key === 'ArrowRight' || e.key === 'PageDown') {
          e.preventDefault();
          if (stepIndex < 4) {
            navigateTo(episodeId, storyIndex, (stepIndex + 1) as StepIndex);
          } else {
            handleNextStory();
          }
        } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
          e.preventDefault();
          if (stepIndex > 0) {
            navigateTo(episodeId, storyIndex, (stepIndex - 1) as StepIndex);
          } else {
            handlePrevStory();
          }
        } else if (e.key.toLowerCase() === 't') {
          setIsScriptOpen((prev) => !prev);
        } else if (e.key.toLowerCase() === 'f') {
          toggleFullscreen();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    view,
    episodeId,
    storyIndex,
    stepIndex,
    isTocOpen,
    isGuideOpen,
    navigateTo,
    handleNextStory,
    handlePrevStory,
    toggleFullscreen,
  ]);

  const currentStory = getStory(episodeId, storyIndex);

  return (
    <>
      {view === 'home' ? (
        <HomeView
          savedProgress={savedProgress}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          onStartStory={(ep, sIdx, stIdx = 0) => navigateTo(ep, sIdx, stIdx)}
          onOpenToc={() => setIsTocOpen(true)}
          onOpenGuide={() => setIsGuideOpen(true)}
          onResetProgress={() => {
            clearProgress();
            setSavedProgress(null);
          }}
        />
      ) : (
        <StoryStage
          episodeId={episodeId}
          storyIndex={storyIndex}
          stepIndex={stepIndex}
          story={currentStory}
          isFullscreen={isFullscreen}
          isScriptOpen={isScriptOpen}
          onGoHome={() => {
            setIsScriptOpen(false);
            setView('home');
          }}
          onSelectEpisode={(ep) => navigateTo(ep, 0, 0)}
          onOpenToc={() => setIsTocOpen(true)}
          onToggleScript={() => setIsScriptOpen((prev) => !prev)}
          onToggleFullscreen={toggleFullscreen}
          onChangeStep={(step) => navigateTo(episodeId, storyIndex, step)}
          onPrevStory={handlePrevStory}
          onNextStory={handleNextStory}
          onReplayStory={() => navigateTo(episodeId, storyIndex, 0)}
        />
      )}

      <TeacherScriptPanel
        story={currentStory}
        isOpen={isScriptOpen && view === 'stage'}
        onClose={() => setIsScriptOpen(false)}
      />

      <TocModal
        isOpen={isTocOpen}
        onClose={() => setIsTocOpen(false)}
        currentEpisodeId={view === 'stage' ? episodeId : undefined}
        currentStoryIndex={view === 'stage' ? storyIndex : undefined}
        onSelectStory={(ep, sIdx) => navigateTo(ep, sIdx, 0)}
      />

      <TeacherGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
      />
    </>
  );
}
