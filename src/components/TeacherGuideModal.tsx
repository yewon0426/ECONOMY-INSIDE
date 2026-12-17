import React from 'react';
import { X, Clock, Monitor, Keyboard, MessageSquare } from 'lucide-react';

interface TeacherGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TeacherGuideModal: React.FC<TeacherGuideModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="교사용 진행 안내"
      className="fixed inset-0 z-50 bg-[#222222]/60 backdrop-blur-[2px] flex items-center justify-center p-4 md:p-8"
    >
      <div className="w-full max-w-3xl max-h-[88vh] bg-[#FFF5DF] nb-card rounded-2xl flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-[#222222] text-[#FFF5DF]">
          <div>
            <div className="text-xs font-bold tracking-wider text-[#9EDDD3]">
              TEACHER GUIDE · 고1 통합사회2 방과후 수업
            </div>
            <h2 className="text-xl font-black">교사용 수업 진행 안내</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="교사용 안내 닫기"
            className="w-10 h-10 rounded-lg bg-[#FFF5DF] text-[#222222] border-2 border-[#222222] flex items-center justify-center hover:bg-[#F8CF54] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5 text-[#222222]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#FFFDF7] border-2 border-[#222222] rounded-xl p-4">
              <div className="flex items-center gap-2 font-extrabold text-base mb-2">
                <Clock className="w-5 h-5" />
                <span>2차시 (각 50분) 수업 배분</span>
              </div>
              <ul className="text-sm space-y-1.5 font-medium leading-relaxed">
                <li>· <strong>1차시 (EPISODE 01)</strong>: 일상 소비 &amp; 기업 전략 7편 (스토리당 5~7분)</li>
                <li>· <strong>2차시 (EPISODE 02)</strong>: AI·월급·금융·주거·행복 7편 (스토리당 5~7분)</li>
                <li>· 별도 인쇄물이나 학생 기기 없이 전자칠판 화면만으로 진행합니다.</li>
              </ul>
            </div>

            <div className="bg-[#FFFDF7] border-2 border-[#222222] rounded-xl p-4">
              <div className="flex items-center gap-2 font-extrabold text-base mb-2">
                <MessageSquare className="w-5 h-5" />
                <span>5단계 스토리텔링 진행법</span>
              </div>
              <ul className="text-sm space-y-1.5 font-medium leading-relaxed">
                <li>· <strong>1. HOOK</strong> → 일상 사례로 호기심 열기</li>
                <li>· <strong>2. GUESS</strong> → 손들기/선택지 클릭으로 학생 예상 모으기</li>
                <li>· <strong>3. REVEAL</strong> → 반전 사례 및 구조 시각화 공개</li>
                <li>· <strong>4. ECONOMY</strong> → 시뮬레이션 조작 + 교과 개념 연결</li>
                <li>· <strong>5. TAKEAWAY</strong> → 오늘의 한 줄로 정리 후 다음 스토리 이동</li>
              </ul>
            </div>
          </div>

          <div className="bg-[#F8CF54]/35 border-2 border-[#222222] rounded-xl p-4">
            <div className="flex items-center gap-2 font-extrabold text-base mb-2">
              <Monitor className="w-5 h-5" />
              <span>전자칠판 &amp; 교사용 대본 활용 팁</span>
            </div>
            <p className="text-sm font-medium leading-relaxed">
              상단 우측의 <strong>[교사용 대본]</strong> 버튼을 누르면 교사용 10단계 구어체 대본 패널이 열립니다.
              수업 중에는 대본을 닫아 두고 <strong>[전체 화면]</strong> 모드로 진행하거나, 필요할 때만 살짝 열어 핵심 질문과 조작 가이드를 확인하세요.
              모든 시뮬레이션의 숫자는 원리 이해를 돕기 위한 <strong>가상 교육용 모형</strong>으로 설계되어 있습니다.
            </p>
          </div>

          <div className="bg-[#FFFDF7] border-2 border-[#222222] rounded-xl p-4">
            <div className="flex items-center gap-2 font-extrabold text-base mb-2">
              <Keyboard className="w-5 h-5" />
              <span>키보드 단축키 (무선 프리젠터 호환)</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-bold">
              <div className="p-2.5 rounded-lg bg-[#FFF5DF] border border-[#222222]">
                <span className="font-mono-num block text-sm">→ / PageDown</span>
                <span className="text-[#222222]/75">다음 단계</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#FFF5DF] border border-[#222222]">
                <span className="font-mono-num block text-sm">← / PageUp</span>
                <span className="text-[#222222]/75">이전 단계</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#FFF5DF] border border-[#222222]">
                <span className="font-mono-num block text-sm">T 키</span>
                <span className="text-[#222222]/75">교사용 대본 열기/닫기</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#FFF5DF] border border-[#222222]">
                <span className="font-mono-num block text-sm">F 키</span>
                <span className="text-[#222222]/75">전체 화면 전환</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
