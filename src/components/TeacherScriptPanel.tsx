import React from 'react';
import { X, BookOpen, MessageCircle, Lightbulb, AlertTriangle, ArrowRightCircle } from 'lucide-react';
import { StoryData } from '../types/economy';

interface TeacherScriptPanelProps {
  story: StoryData;
  isOpen: boolean;
  onClose: () => void;
}

export const TeacherScriptPanel: React.FC<TeacherScriptPanelProps> = ({
  story,
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const s = story.teacherScript;

  const sections = [
    { num: '01', title: '자연스러운 도입 멘트', body: s.opening, bg: 'bg-[#FFF5DF]' },
    { num: '02', title: '일상 경험 연결 질문', body: s.dailyQuestion, bg: 'bg-[#F8CF54]/25' },
    {
      num: '03',
      title: '예상 학생 답변',
      list: s.expectedAnswers,
      bg: 'bg-[#A8D7F5]/25',
    },
    { num: '04', title: '예상 답변에 대한 교사 반응', body: s.teacherReaction, bg: 'bg-[#FFF5DF]' },
    { num: '05', title: '실제 사례 구체적 설명', body: s.caseExplanation, bg: 'bg-[#9EDDD3]/25' },
    { num: '06', title: '학생 눈높이 경제 원리 설명', body: s.principleExplanation, bg: 'bg-[#C5BAF4]/25' },
    { num: '07', title: '시각 자료 · 시뮬레이션 조작 안내', body: s.visualGuide, bg: 'bg-[#BCE3B0]/30' },
    { num: '08', title: '개념적 주의사항', body: s.cautionNote, bg: 'bg-[#F7B4C8]/25', icon: AlertTriangle },
    { num: '09', title: '통합사회2 교과 내용 연결', body: s.curriculumLink, bg: 'bg-[#FFF5DF]', icon: BookOpen },
    { num: '10', title: '마무리 및 다음 스토리 연결 멘트', body: s.closingBridge, bg: 'bg-[#F6B17D]/25', icon: ArrowRightCircle },
  ];

  return (
    <aside
      aria-label="교사용 강의 대본 패널"
      className="fixed inset-y-0 right-0 z-50 w-full max-w-xl bg-[#FFFDF7] border-l-4 border-[#222222] shadow-[-8px_0px_0px_#222222] flex flex-col"
    >
      <div className="flex items-center justify-between gap-4 px-6 py-4 bg-[#222222] text-[#FFF5DF]">
        <div className="min-w-0">
          <div className="text-xs font-bold tracking-wider text-[#F8CF54]">
            TEACHER SCRIPT · 5~7분 진행 가이드
          </div>
          <h2 className="text-lg font-extrabold truncate mt-0.5">
            STORY 0{story.number}. {story.title}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="교사용 대본 닫기"
          className="shrink-0 w-10 h-10 rounded-lg bg-[#FFF5DF] text-[#222222] border-2 border-[#222222] flex items-center justify-center hover:bg-[#F8CF54] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold text-[#222222]/70 pb-2 border-b-2 border-[#222222]/15">
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>수업 흐름에 맞춰 그대로 읽거나 구어체로 변형해 활용하세요.</span>
        </div>

        {sections.map((sec) => {
          const Icon = sec.icon || Lightbulb;
          return (
            <div
              key={sec.num}
              className={`rounded-xl border-2 border-[#222222] p-4 ${sec.bg}`}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="font-mono-num text-xs font-extrabold px-2 py-0.5 bg-[#222222] text-[#FFF5DF] rounded">
                  {sec.num}
                </span>
                <Icon className="w-4 h-4 shrink-0 text-[#222222]" />
                <h3 className="text-sm font-extrabold text-[#222222]">{sec.title}</h3>
              </div>
              {sec.body && (
                <p className="text-sm leading-relaxed text-[#222222] font-medium">
                  {sec.body}
                </p>
              )}
              {sec.list && (
                <ul className="space-y-1.5 text-sm leading-relaxed text-[#222222] font-medium">
                  {sec.list.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-mono-num font-bold text-[#222222]/70">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
};
