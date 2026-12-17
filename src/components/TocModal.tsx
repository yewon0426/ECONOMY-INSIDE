import React from 'react';
import { X, ArrowRight } from 'lucide-react';
import { EPISODE_LIST } from '../data/curriculum';
import { EpisodeId } from '../types/economy';

interface TocModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentEpisodeId?: EpisodeId;
  currentStoryIndex?: number;
  onSelectStory: (episodeId: EpisodeId, storyIndex: number) => void;
}

export const TocModal: React.FC<TocModalProps> = ({
  isOpen,
  onClose,
  currentEpisodeId,
  currentStoryIndex,
  onSelectStory,
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="전체 스토리 목차"
      className="fixed inset-0 z-50 bg-[#222222]/60 backdrop-blur-[2px] flex items-center justify-center p-4 md:p-8"
    >
      <div className="w-full max-w-5xl max-h-[88vh] bg-[#FFF5DF] nb-card rounded-2xl flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-[#222222] text-[#FFF5DF]">
          <div>
            <div className="text-xs font-bold tracking-wider text-[#F8CF54]">
              CURRICULUM INDEX · 총 14 STORIES
            </div>
            <h2 className="text-xl font-black">전체 스토리 목차 (원하는 주제로 바로 이동)</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="전체 목차 닫기"
            className="w-10 h-10 rounded-lg bg-[#FFF5DF] text-[#222222] border-2 border-[#222222] flex items-center justify-center hover:bg-[#F8CF54] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {EPISODE_LIST.map((ep) => (
            <section key={ep.id} className="space-y-3">
              <div
                className="p-4 rounded-xl border-2 border-[#222222]"
                style={{ backgroundColor: ep.accent }}
              >
                <div className="text-xs font-extrabold tracking-wider text-[#222222]/80">
                  {ep.label} · {ep.storyCountLabel} · {ep.durationLabel}
                </div>
                <h3 className="text-xl font-black text-[#222222] mt-1">{ep.title}</h3>
                <p className="text-sm font-semibold text-[#222222]/85 mt-0.5">{ep.subtitle}</p>
              </div>

              <div className="space-y-2.5">
                {ep.stories.map((story, idx) => {
                  const isActive =
                    currentEpisodeId === ep.id && currentStoryIndex === idx;
                  return (
                    <button
                      key={story.id}
                      type="button"
                      onClick={() => {
                        onSelectStory(ep.id, idx);
                        onClose();
                      }}
                      className={`w-full text-left p-3.5 rounded-xl border-2 border-[#222222] flex items-center justify-between gap-3 transition-transform cursor-pointer ${
                        isActive
                          ? 'bg-[#222222] text-[#FFF5DF] shadow-[3px_3px_0px_#F8CF54]'
                          : 'bg-[#FFFDF7] text-[#222222] hover:-translate-y-0.5 hover:bg-[#FFFFFF]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className="font-mono-num w-9 h-9 rounded-lg border-2 border-[#222222] flex items-center justify-center text-sm font-black shrink-0 text-[#222222]"
                          style={{ backgroundColor: story.accent }}
                        >
                          0{story.number}
                        </span>
                        <div className="min-w-0">
                          <div className="font-extrabold text-base truncate">
                            {story.title}
                          </div>
                          <div
                            className={`text-xs truncate mt-0.5 ${
                              isActive ? 'text-[#FFF5DF]/80' : 'text-[#222222]/70'
                            }`}
                          >
                            {story.subtitle} · {story.durationMinutes}분
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};
