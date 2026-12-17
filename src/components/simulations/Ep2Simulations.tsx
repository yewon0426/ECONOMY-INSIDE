import React, { useState } from 'react';
import {
  calculateBudgetAllocation,
  calculateCompoundAndRealValue,
  calculateHousingComparison,
  calculateStockValuation,
  calculateMacroPricePressure,
  calculateHourlyTradeoff,
} from '../../utils/simulations';

/* --------------------------------------------------------------------------
 * EP2-S1: AI 시대, 직업 속 세부 업무 비교 참여 활동
 * -------------------------------------------------------------------------- */
export const AiTaskExplorerSim: React.FC = () => {
  type JobId = 'creator' | 'doctor' | 'developer';
  const [selectedJob, setSelectedJob] = useState<JobId>('doctor');
  const [votes, setVotes] = useState<Record<string, 'ai' | 'collab' | 'human'>>({
    'doc-1': 'ai',
    'doc-2': 'collab',
    'doc-3': 'human',
    'cre-1': 'ai',
    'cre-2': 'collab',
    'cre-3': 'human',
    'dev-1': 'ai',
    'dev-2': 'collab',
    'dev-3': 'human',
  });

  const jobs: Record<
    JobId,
    { label: string; tasks: { id: string; text: string; guide: string }[] }
  > = {
    doctor: {
      label: '의료·보건 전문가',
      tasks: [
        { id: 'doc-1', text: '진료 차트 요약 및 검사 수치 1차 정리', guide: '정형 데이터 정리는 AI 보조 효율이 높음' },
        { id: 'doc-2', text: '의료 영상 이상 징후 탐색 및 치료안 비교', guide: 'AI가 후보를 찾고 의사가 맥락을 최종 판단' },
        { id: 'doc-3', text: '환자·가족의 불안을 공감하며 수술 결정·책임', guide: '신뢰·윤리적 책임은 인간의 핵심 역할' },
      ],
    },
    creator: {
      label: '콘텐츠 크리에이터',
      tasks: [
        { id: 'cre-1', text: '자막 초안 생성 및 다국어 번역', guide: '반복적인 변환 작업은 AI가 빠르게 처리' },
        { id: 'cre-2', text: '아이디어 브레인스토밍과 썸네일 시안 실험', guide: 'AI로 여러 시안을 뽑고 사람이 취향·맥락 선택' },
        { id: 'cre-3', text: '시청자와 교감하는 고유한 시선과 진정성 있는 스토리', guide: '독창적 경험과 인간적 매력은 대체 어려움' },
      ],
    },
    developer: {
      label: '소프트웨어 개발자',
      tasks: [
        { id: 'dev-1', text: '반복적인 보일러플레이트 코드 작성 및 문법 수정', guide: '자동화 도구가 작성 시간을 크게 단축' },
        { id: 'dev-2', text: '오류 원인 추적 및 테스트 케이스 설계', guide: 'AI 보조로 생산성을 높이는 협업 영역' },
        { id: 'dev-3', text: '사용자의 진짜 문제 정의 및 서비스 아키텍처 책임', guide: '가치 판단과 조직 조율은 사람의 몫' },
      ],
    },
  };

  const cur = jobs[selectedJob];

  return (
    <div className="bg-[#FFFDF7] nb-card rounded-2xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-extrabold text-[#222222]/70">
            교실 참여 활동 · 특정 직업 소멸 단정 아님
          </span>
          <h4 className="text-lg font-black text-[#222222]">
            직업 하나를 "세부 업무"로 쪼개서 역할 분류해 보기
          </h4>
        </div>
        <div className="flex gap-2">
          {(Object.keys(jobs) as JobId[]).map((jid) => (
            <button
              key={jid}
              type="button"
              onClick={() => setSelectedJob(jid)}
              className={`px-3 py-1.5 text-xs font-extrabold rounded-lg border-2 border-[#222222] cursor-pointer ${
                selectedJob === jid ? 'bg-[#222222] text-[#A8D7F5]' : 'bg-[#FFF5DF]'
              }`}
            >
              {jobs[jid].label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {cur.tasks.map((task) => {
          const picked = votes[task.id] || 'collab';
          return (
            <div
              key={task.id}
              className="p-3.5 rounded-xl bg-[#FFF5DF] border-2 border-[#222222] flex flex-col md:flex-row md:items-center justify-between gap-3"
            >
              <div>
                <div className="text-sm font-black text-[#222222]">{task.text}</div>
                <div className="text-xs font-medium text-[#222222]/75 mt-0.5">
                  참고 관점: {task.guide}
                </div>
              </div>
              <div className="flex gap-1.5 shrink-0">
                {(
                  [
                    { id: 'ai', label: 'AI 대체 쉬움', color: 'bg-[#F7B4C8]' },
                    { id: 'collab', label: 'AI+사람 협업', color: 'bg-[#F8CF54]' },
                    { id: 'human', label: '사람 핵심 역할', color: 'bg-[#BCE3B0]' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setVotes((prev) => ({ ...prev, [task.id]: opt.id }))}
                    className={`px-2.5 py-1.5 text-xs font-extrabold rounded-lg border-2 border-[#222222] cursor-pointer ${
                      picked === opt.id ? opt.color : 'bg-[#FFFFFF]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * EP2-S2: 월급 300만 원(가상 실수령액) 생활비 예산 시뮬레이터
 * -------------------------------------------------------------------------- */
export const SalaryBudgetSim: React.FC = () => {
  const grossSalary = 300; // 세전 300만 원
  const netIncome = 265; // 교육용 가상 실수령액 265만 원
  const [housing, setHousing] = useState(75);
  const [food, setFood] = useState(55);
  const [transportAndComms, setTransportAndComms] = useState(25);
  const [leisureAndOther, setLeisureAndOther] = useState(45);

  const budget = calculateBudgetAllocation(netIncome, {
    housing,
    food,
    transportAndComms,
    leisureAndOther,
  });

  const applyPreset = (type: 'studio' | 'home' | 'tight') => {
    if (type === 'studio') {
      setHousing(75);
      setFood(55);
      setTransportAndComms(25);
      setLeisureAndOther(45);
    } else if (type === 'home') {
      setHousing(20);
      setFood(40);
      setTransportAndComms(20);
      setLeisureAndOther(45);
    } else {
      setHousing(90);
      setFood(70);
      setTransportAndComms(35);
      setLeisureAndOther(80);
    }
  };

  return (
    <div className="bg-[#FFFDF7] nb-card rounded-2xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-extrabold text-[#222222]/70">
            교육용 가상 가정치 (실제 급여 공제 결과 아님) · 세전 300만 원 → 가정 실수령 265만 원
          </span>
          <h4 className="text-lg font-black text-[#222222]">
            첫 월급 생활비 배분 &amp; 저축률 시뮬레이터
          </h4>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => applyPreset('studio')}
            className="px-2.5 py-1.5 text-xs font-extrabold rounded-lg border-2 border-[#222222] bg-[#FFF5DF] hover:bg-[#BCE3B0] cursor-pointer"
          >
            수도권 자취 예시
          </button>
          <button
            type="button"
            onClick={() => applyPreset('home')}
            className="px-2.5 py-1.5 text-xs font-extrabold rounded-lg border-2 border-[#222222] bg-[#FFF5DF] hover:bg-[#A8D7F5] cursor-pointer"
          >
            본가 거주 예시
          </button>
          <button
            type="button"
            onClick={() => applyPreset('tight')}
            className="px-2.5 py-1.5 text-xs font-extrabold rounded-lg border-2 border-[#222222] bg-[#FFF5DF] hover:bg-[#F7B4C8] cursor-pointer"
          >
            과소비 적자 예시
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { id: 'b-house', label: '주거비 (월세·관리비)', val: housing, set: setHousing, max: 130 },
            { id: 'b-food', label: '식비·카페', val: food, set: setFood, max: 110 },
            { id: 'b-trans', label: '교통·통신·구독', val: transportAndComms, set: setTransportAndComms, max: 70 },
            { id: 'b-leisure', label: '여가·쇼핑·경조사', val: leisureAndOther, set: setLeisureAndOther, max: 110 },
          ].map((item) => (
            <div key={item.id} className="p-3 rounded-xl bg-[#FFF5DF] border-2 border-[#222222]">
              <div className="flex justify-between text-xs font-extrabold mb-1.5">
                <label htmlFor={item.id}>{item.label}</label>
                <span className="font-mono-num">{item.val}만 원</span>
              </div>
              <input
                id={item.id}
                type="range"
                min={0}
                max={item.max}
                step={5}
                value={item.val}
                onChange={(e) => item.set(Number(e.target.value))}
                className="w-full nb-slider"
              />
            </div>
          ))}
        </div>

        <div className="lg:col-span-5 space-y-3">
          <div className="p-4 rounded-xl bg-[#FFF5DF] border-2 border-[#222222] space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span>세전 급여 (참고)</span>
              <span className="font-mono-num">{grossSalary}만 원</span>
            </div>
            <div className="flex justify-between text-xs font-bold">
              <span>가상 실수령액 (세후)</span>
              <span className="font-mono-num">{netIncome}만 원</span>
            </div>
            <div className="flex justify-between text-sm font-black pt-1 border-t border-[#222222]/20">
              <span>총 지출 합계 ({budget.expenseRatio}%)</span>
              <span className="font-mono-num">{budget.totalSpent}만 원</span>
            </div>
          </div>

          <div
            className={`p-4 rounded-xl border-2 border-[#222222] ${
              budget.isDeficit ? 'bg-[#F7B4C8]' : 'bg-[#BCE3B0]'
            }`}
          >
            <div className="text-xs font-extrabold">
              {budget.isDeficit ? '월간 적자 (비상금·빚 필요)' : '남은 금액 (저축·투자 가능)'}
            </div>
            <div className="flex items-baseline justify-between mt-1">
              <span className="font-mono-num text-2xl font-black">
                {budget.remaining}만 원
              </span>
              <span className="font-mono-num text-sm font-black">
                저축률 {budget.savingsRate}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * EP2-S3: 복리 & 실질 구매력 시뮬레이터
 * -------------------------------------------------------------------------- */
export const CompoundRealValueSim: React.FC = () => {
  const [principalMan, setPrincipalMan] = useState(10000); // 1억 원
  const [rate, setRate] = useState(7.18);
  const [years, setYears] = useState(10);
  const [inflation, setInflation] = useState(2.5);

  const res = calculateCompoundAndRealValue(principalMan, rate, years, inflation);
  const maxVal = Math.max(res.finalCompound * 1.1, principalMan * 2.2);

  return (
    <div className="bg-[#FFFDF7] nb-card rounded-2xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-extrabold text-[#222222]/70">
            복리 공식: FV = PV × (1 + r)^n · 실질가치 = FV ÷ (1 + 물가)^n
          </span>
          <h4 className="text-lg font-black text-[#222222]">
            명목 미래 가치 vs 물가 반영 실질 구매력 비교
          </h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setPrincipalMan(10000);
            setYears(10);
            setRate(7.18);
          }}
          className="px-3 py-1.5 text-xs font-extrabold rounded-lg border-2 border-[#222222] bg-[#F8CF54] cursor-pointer"
        >
          1억 → 2억(10년) 분기점 맞추기 ({res.requiredCagrToDouble}%)
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div>
          <div className="flex justify-between text-xs font-extrabold mb-1">
            <label htmlFor="cmp-prin">초기 투자금</label>
            <span className="font-mono-num">{(principalMan / 10000).toFixed(1)}억 원</span>
          </div>
          <input
            id="cmp-prin"
            type="range"
            min={5000}
            max={20000}
            step={1000}
            value={principalMan}
            onChange={(e) => setPrincipalMan(Number(e.target.value))}
            className="w-full nb-slider"
          />
        </div>
        <div>
          <div className="flex justify-between text-xs font-extrabold mb-1">
            <label htmlFor="cmp-rate">연 수익률</label>
            <span className="font-mono-num">{rate}%</span>
          </div>
          <input
            id="cmp-rate"
            type="range"
            min={1}
            max={12}
            step={0.1}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="w-full nb-slider"
          />
        </div>
        <div>
          <div className="flex justify-between text-xs font-extrabold mb-1">
            <label htmlFor="cmp-years">투자 기간</label>
            <span className="font-mono-num">{years}년</span>
          </div>
          <input
            id="cmp-years"
            type="range"
            min={5}
            max={25}
            step={1}
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            className="w-full nb-slider"
          />
        </div>
        <div>
          <div className="flex justify-between text-xs font-extrabold mb-1">
            <label htmlFor="cmp-inf">연 물가 상승률</label>
            <span className="font-mono-num">{inflation}%</span>
          </div>
          <input
            id="cmp-inf"
            type="range"
            min={0}
            max={6}
            step={0.5}
            value={inflation}
            onChange={(e) => setInflation(Number(e.target.value))}
            className="w-full nb-slider"
          />
        </div>
      </div>

      {/* Bar Chart comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7 bg-[#FFF5DF] border-2 border-[#222222] rounded-xl p-3">
          <div className="flex items-end gap-1.5 h-36 pt-3">
            {res.series
              .filter((_, idx) => idx === 0 || idx === res.series.length - 1 || idx % Math.max(1, Math.floor(years / 5)) === 0)
              .map((pt) => {
                const compH = Math.min(100, (pt.compoundNominal / maxVal) * 100);
                const realH = Math.min(100, (pt.realValue / maxVal) * 100);
                return (
                  <div key={pt.year} className="flex-1 flex flex-col items-center h-full justify-end">
                    <div className="w-full flex items-end justify-center gap-1 h-28">
                      <div
                        className="w-4 bg-[#F8CF54] border-2 border-[#222222] rounded-t"
                        style={{ height: `${compH}%` }}
                        title={`복리 명목: ${pt.compoundNominal}만 원`}
                      />
                      <div
                        className="w-4 bg-[#A8D7F5] border-2 border-[#222222] rounded-t"
                        style={{ height: `${realH}%` }}
                        title={`실질 구매력: ${pt.realValue}만 원`}
                      />
                    </div>
                    <span className="font-mono-num text-[11px] font-bold mt-1">{pt.year}년</span>
                  </div>
                );
              })}
          </div>
          <div className="flex items-center gap-4 text-xs font-extrabold mt-2 pt-2 border-t border-[#222222]/15">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 bg-[#F8CF54] border border-[#222222] inline-block" /> 명목 복리 금액
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 bg-[#A8D7F5] border border-[#222222] inline-block" /> 물가 반영 실질 가치
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-2.5">
          <div className="p-3 rounded-xl bg-[#FFF5DF] border-2 border-[#222222] flex justify-between items-center">
            <span className="text-xs font-bold">단리 적용 시 ({years}년 후)</span>
            <span className="font-mono-num font-black">{(res.finalSimple / 10000).toFixed(2)}억 원</span>
          </div>
          <div className="p-3 rounded-xl bg-[#F8CF54]/60 border-2 border-[#222222] flex justify-between items-center">
            <span className="text-xs font-bold">복리 명목 가치 ({years}년 후)</span>
            <span className="font-mono-num text-lg font-black">{(res.finalCompound / 10000).toFixed(2)}억 원</span>
          </div>
          <div className="p-3 rounded-xl bg-[#A8D7F5]/60 border-2 border-[#222222] flex justify-between items-center">
            <span className="text-xs font-bold">현재 기준 실질 구매력</span>
            <span className="font-mono-num text-lg font-black">{(res.finalReal / 10000).toFixed(2)}억 원</span>
          </div>
          <div className="text-xs font-bold text-[#222222]/80">
            원금 2배 달성 필요 연복리 수익률({years}년): <strong className="font-mono-num">{res.requiredCagrToDouble}%</strong>
          </div>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * EP2-S4: 평생 월세 vs 대출받아 내 집 마련 시뮬레이터
 * -------------------------------------------------------------------------- */
export const HousingComparisonSim: React.FC = () => {
  const [monthlyRent, setMonthlyRent] = useState(90);
  const [homePrice, setHomePrice] = useState(50000); // 5억 원
  const [loanAmount, setLoanAmount] = useState(30000); // 3억 원
  const [rate, setRate] = useState(4.0);

  const safeLoan = Math.min(loanAmount, homePrice);
  const res = calculateHousingComparison(monthlyRent, homePrice, safeLoan, rate, 30);

  return (
    <div className="bg-[#FFFDF7] nb-card rounded-2xl p-5 space-y-4">
      <div>
        <span className="text-xs font-extrabold text-[#222222]/70">
          가상 교육용 모형 (30년 원리금균등상환 가정 · 세금·집값 변동 제외)
        </span>
        <h4 className="text-lg font-black text-[#222222]">
          월세 거주 vs 주택 담보 대출 상환액(이자 vs 원리금) 비교
        </h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div>
          <div className="flex justify-between text-xs font-extrabold mb-1">
            <label htmlFor="hs-rent">가상 월세</label>
            <span className="font-mono-num">{monthlyRent}만 원/월</span>
          </div>
          <input
            id="hs-rent"
            type="range"
            min={50}
            max={200}
            step={10}
            value={monthlyRent}
            onChange={(e) => setMonthlyRent(Number(e.target.value))}
            className="w-full nb-slider"
          />
        </div>
        <div>
          <div className="flex justify-between text-xs font-extrabold mb-1">
            <label htmlFor="hs-price">주택 가격</label>
            <span className="font-mono-num">{(homePrice / 10000).toFixed(1)}억 원</span>
          </div>
          <input
            id="hs-price"
            type="range"
            min={30000}
            max={90000}
            step={5000}
            value={homePrice}
            onChange={(e) => setHomePrice(Number(e.target.value))}
            className="w-full nb-slider"
          />
        </div>
        <div>
          <div className="flex justify-between text-xs font-extrabold mb-1">
            <label htmlFor="hs-loan">대출 금액</label>
            <span className="font-mono-num">{(safeLoan / 10000).toFixed(1)}억 원</span>
          </div>
          <input
            id="hs-loan"
            type="range"
            min={10000}
            max={homePrice}
            step={5000}
            value={safeLoan}
            onChange={(e) => setLoanAmount(Number(e.target.value))}
            className="w-full nb-slider"
          />
        </div>
        <div>
          <div className="flex justify-between text-xs font-extrabold mb-1">
            <label htmlFor="hs-rate">연 대출 금리</label>
            <span className="font-mono-num">{rate.toFixed(1)}%</span>
          </div>
          <input
            id="hs-rate"
            type="range"
            min={2.0}
            max={7.0}
            step={0.5}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="w-full nb-slider"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-[#A8D7F5]/40 border-2 border-[#222222] space-y-2">
          <div className="text-sm font-black">옵션 A · 월세 선택 시</div>
          <div className="flex justify-between text-xs font-bold">
            <span>매달 나가는 주거비</span>
            <span className="font-mono-num text-base font-black">{res.monthlyRentManwon}만 원</span>
          </div>
          <div className="flex justify-between text-xs font-bold">
            <span>10년 누적 월세 지출</span>
            <span className="font-mono-num">{(res.tenYearRentOutflowManwon / 10000).toFixed(2)}억 원</span>
          </div>
          <p className="text-xs font-medium text-[#222222]/85 pt-1">
            장점: 자기자본 {(res.ownCapitalManwon / 10000).toFixed(1)}억 원을 현금·금융자산으로 유연하게 굴릴 수 있고 이사 이동이 자유롭습니다.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#F6B17D]/45 border-2 border-[#222222] space-y-2">
          <div className="text-sm font-black">옵션 B · 대출받아 매매 시</div>
          <div className="flex justify-between text-xs font-bold">
            <span>필요 자기자본 (현금)</span>
            <span className="font-mono-num">{(res.ownCapitalManwon / 10000).toFixed(1)}억 원</span>
          </div>
          <div className="flex justify-between text-xs font-bold">
            <span>첫 달 단순 이자만</span>
            <span className="font-mono-num">{res.firstMonthInterestManwon}만 원</span>
          </div>
          <div className="flex justify-between text-xs font-black pt-1 border-t border-[#222222]/20">
            <span>실제 월 원리금 상환액 (원금+이자)</span>
            <span className="font-mono-num text-base">{res.monthlyPaymentManwon}만 원</span>
          </div>
          <div className="text-xs font-medium text-[#222222]/85">
            30년 만기 시 총 이자 부담만 약 {(res.totalInterestManwon / 10000).toFixed(2)}억 원 (집값 상승·하락에 따라 순자산 변동)
          </div>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * EP2-S5: 주식 평가손익 & 시가총액 변화 시뮬레이터
 * -------------------------------------------------------------------------- */
export const StockValuationSim: React.FC = () => {
  const [shares, setShares] = useState(100);
  const [buyPrice] = useState(50000);
  const [currentPrice, setCurrentPrice] = useState(35000);
  const totalIssuedShares = 10_000_000; // 1,000만 주 가상 기업

  const val = calculateStockValuation(shares, buyPrice, currentPrice, totalIssuedShares);

  return (
    <div className="bg-[#FFFDF7] nb-card rounded-2xl p-5 space-y-4">
      <div>
        <span className="text-xs font-extrabold text-[#222222]/70">
          가상 기업 모형 (총 발행주식 1,000만 주 · 나의 매입가 50,000원)
        </span>
        <h4 className="text-lg font-black text-[#222222]">
          주가 변동에 따른 내 평가손익 &amp; 기업 시가총액 변화
        </h4>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-3.5 rounded-xl bg-[#FFF5DF] border-2 border-[#222222]">
          <div className="flex justify-between text-xs font-extrabold mb-1">
            <label htmlFor="stk-shares">내가 보유한 주식 수</label>
            <span className="font-mono-num">{shares.toLocaleString()}주</span>
          </div>
          <input
            id="stk-shares"
            type="range"
            min={20}
            max={300}
            step={20}
            value={shares}
            onChange={(e) => setShares(Number(e.target.value))}
            className="w-full nb-slider"
          />
        </div>
        <div className="p-3.5 rounded-xl bg-[#FFF5DF] border-2 border-[#222222]">
          <div className="flex justify-between text-xs font-extrabold mb-1">
            <label htmlFor="stk-price">현재 시장 거래 주가</label>
            <span className="font-mono-num">{currentPrice.toLocaleString()}원</span>
          </div>
          <input
            id="stk-price"
            type="range"
            min={15000}
            max={85000}
            step={5000}
            value={currentPrice}
            onChange={(e) => setCurrentPrice(Number(e.target.value))}
            className="w-full nb-slider"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-xl bg-[#FFF5DF] border-2 border-[#222222]">
          <div className="text-xs font-bold">매입 금액 (이미 지불한 돈)</div>
          <div className="font-mono-num text-lg font-black mt-1">
            {val.investedAmount.toLocaleString()}원
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-[#A8D7F5]/50 border-2 border-[#222222]">
          <div className="text-xs font-bold">현재 평가액</div>
          <div className="font-mono-num text-lg font-black mt-1">
            {val.currentValuation.toLocaleString()}원
          </div>
        </div>
        <div
          className={`p-3.5 rounded-xl border-2 border-[#222222] ${
            val.unrealizedPnl >= 0 ? 'bg-[#BCE3B0]' : 'bg-[#F7B4C8]'
          }`}
        >
          <div className="text-xs font-bold">평가손익 (아직 미실현)</div>
          <div className="font-mono-num text-lg font-black mt-1">
            {val.unrealizedPnl >= 0 ? '+' : ''}
            {val.unrealizedPnl.toLocaleString()}원 ({val.returnPercent}%)
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-[#F8CF54]/55 border-2 border-[#222222]">
          <div className="text-xs font-bold">기업 시가총액 변화</div>
          <div className="font-mono-num text-lg font-black mt-1">
            {val.marketCapDelta >= 0 ? '+' : ''}
            {(val.marketCapDelta / 100_000_000).toLocaleString()}억 원
          </div>
          <div className="text-[11px] font-bold">
            현재 시총 {(val.currentMarketCap / 100_000_000).toLocaleString()}억 원
          </div>
        </div>
      </div>

      <p className="text-xs font-bold text-[#222222]/80">
        핵심: 평가액이 줄었다고 해서 같은 금액의 현금이 다른 사람 계좌로 이체된 것이 아니라, 현재 시장에서 매겨진 가격표가 바뀐 것입니다.
      </p>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * EP2-S6: 화폐량(수요) vs 상품 공급량 물가 압력 시뮬레이터
 * -------------------------------------------------------------------------- */
export const MacroMoneySupplySim: React.FC = () => {
  const [moneyMul, setMoneyMul] = useState(2.0);
  const [goodsMul, setGoodsMul] = useState(1.0);

  const res = calculateMacroPricePressure(moneyMul, goodsMul);

  return (
    <div className="bg-[#FFFDF7] nb-card rounded-2xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-extrabold text-[#222222]/70">
            단순 교육 모형 · 현실에서는 생산 여력·재원 조달·기대에 따라 다름
          </span>
          <h4 className="text-lg font-black text-[#222222]">
            시중 화폐·수요 증가 vs 실제 상품 공급량 비교
          </h4>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              setMoneyMul(2.0);
              setGoodsMul(1.0);
            }}
            className="px-2.5 py-1.5 text-xs font-extrabold rounded-lg border-2 border-[#222222] bg-[#F7B4C8] cursor-pointer"
          >
            돈만 2배 · 공급 고정
          </button>
          <button
            type="button"
            onClick={() => {
              setMoneyMul(2.0);
              setGoodsMul(2.0);
            }}
            className="px-2.5 py-1.5 text-xs font-extrabold rounded-lg border-2 border-[#222222] bg-[#BCE3B0] cursor-pointer"
          >
            돈 2배 · 생산도 2배
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-3.5 rounded-xl bg-[#FFF5DF] border-2 border-[#222222]">
          <div className="flex justify-between text-xs font-extrabold mb-1">
            <label htmlFor="mac-money">시중 화폐량 · 구매 수요 배수</label>
            <span className="font-mono-num">{moneyMul.toFixed(1)}배</span>
          </div>
          <input
            id="mac-money"
            type="range"
            min={1.0}
            max={2.5}
            step={0.1}
            value={moneyMul}
            onChange={(e) => setMoneyMul(Number(e.target.value))}
            className="w-full nb-slider"
          />
        </div>
        <div className="p-3.5 rounded-xl bg-[#FFF5DF] border-2 border-[#222222]">
          <div className="flex justify-between text-xs font-extrabold mb-1">
            <label htmlFor="mac-goods">실물 상품·서비스 생산량 배수</label>
            <span className="font-mono-num">{goodsMul.toFixed(1)}배</span>
          </div>
          <input
            id="mac-goods"
            type="range"
            min={0.8}
            max={2.5}
            step={0.1}
            value={goodsMul}
            onChange={(e) => setGoodsMul(Number(e.target.value))}
            className="w-full nb-slider"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-4 rounded-xl bg-[#C5BAF4]/55 border-2 border-[#222222]">
          <div className="text-xs font-bold">가상 물가 지수 (기준=100)</div>
          <div className="font-mono-num text-2xl font-black mt-1">{res.priceIndex}</div>
          <div className="text-xs font-bold mt-1">
            기준 대비 {res.priceChangePercent >= 0 ? `+${res.priceChangePercent}%` : `${res.priceChangePercent}%`}
          </div>
        </div>
        <div className="p-4 rounded-xl bg-[#F8CF54]/55 border-2 border-[#222222]">
          <div className="text-xs font-bold">화폐 1만 원의 실질 구매력</div>
          <div className="font-mono-num text-2xl font-black mt-1">{res.purchasingPowerIndex}%</div>
          <div className="text-xs font-bold mt-1">기준 시점(100%) 대비 체감 가치</div>
        </div>
        <div className="p-4 rounded-xl bg-[#FFF5DF] border-2 border-[#222222] flex items-center text-xs font-bold leading-relaxed">
          {res.priceIndex > 125
            ? '생산이 따라오지 못하면 물가 상승 압력이 커져 명목 금액만큼 풍요로워지기 어렵습니다.'
            : '상품 생산량과 공급 능력이 함께 커지면 물가가 안정되고 실질 생활 수준이 높아집니다.'}
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * EP2-S7: 연봉 1억 vs 매일 4시간 근무 트레이드오프 비교기
 * -------------------------------------------------------------------------- */
export const WorkLifeTradeoffSim: React.FC = () => {
  const [salA, setSalA] = useState(10000);
  const [hrsA, setHrsA] = useState(11);
  const [salB, setSalB] = useState(4800);
  const [hrsB, setHrsB] = useState(4);
  const [commute, setCommute] = useState(1.5);

  const a = calculateHourlyTradeoff(salA, hrsA, commute);
  const b = calculateHourlyTradeoff(salB, hrsB, commute);

  return (
    <div className="bg-[#FFFDF7] nb-card rounded-2xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-extrabold text-[#222222]/70">
            가상 직업 조건 비교 (연 250일 근무 · 하루 수면 8시간 가정)
          </span>
          <h4 className="text-lg font-black text-[#222222]">
            연봉, 실제 시급, 그리고 하루 자유 시간 비교하기
          </h4>
        </div>
        <div className="flex items-center gap-2 text-xs font-extrabold bg-[#FFF5DF] px-3 py-1.5 rounded-lg border-2 border-[#222222]">
          <label htmlFor="wl-commute">왕복 통근:</label>
          <input
            id="wl-commute"
            type="range"
            min={0}
            max={3}
            step={0.5}
            value={commute}
            onChange={(e) => setCommute(Number(e.target.value))}
            className="w-24 nb-slider"
          />
          <span className="font-mono-num">{commute}시간</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Job A */}
        <div className="p-4 rounded-xl bg-[#F8CF54]/45 border-2 border-[#222222] space-y-3">
          <div className="text-base font-black">직업 A · 고소득 장시간형</div>
          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <label htmlFor="wl-salA">연봉</label>
              <span className="font-mono-num">{(salA / 10000).toFixed(2)}억 원 ({salA.toLocaleString()}만)</span>
            </div>
            <input
              id="wl-salA"
              type="range"
              min={5000}
              max={15000}
              step={500}
              value={salA}
              onChange={(e) => setSalA(Number(e.target.value))}
              className="w-full nb-slider"
            />
          </div>
          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <label htmlFor="wl-hrsA">하루 근무 시간</label>
              <span className="font-mono-num">{hrsA}시간</span>
            </div>
            <input
              id="wl-hrsA"
              type="range"
              min={6}
              max={14}
              step={1}
              value={hrsA}
              onChange={(e) => setHrsA(Number(e.target.value))}
              className="w-full nb-slider"
            />
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <div className="p-2.5 rounded-lg bg-[#FFFDF7] border-2 border-[#222222]">
              <div className="text-[11px] font-bold">근무시간 기준 시급</div>
              <div className="font-mono-num text-base font-black">{a.hourlyWageWon.toLocaleString()}원</div>
            </div>
            <div className="p-2.5 rounded-lg bg-[#FFFDF7] border-2 border-[#222222]">
              <div className="text-[11px] font-bold">평일 자유 시간</div>
              <div className="font-mono-num text-base font-black">{a.freeHoursPerWorkday}시간</div>
            </div>
          </div>
        </div>

        {/* Job B */}
        <div className="p-4 rounded-xl bg-[#9EDDD3]/55 border-2 border-[#222222] space-y-3">
          <div className="text-base font-black">직업 B · 워라밸 단시간형</div>
          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <label htmlFor="wl-salB">연봉</label>
              <span className="font-mono-num">{salB.toLocaleString()}만 원</span>
            </div>
            <input
              id="wl-salB"
              type="range"
              min={2500}
              max={8000}
              step={200}
              value={salB}
              onChange={(e) => setSalB(Number(e.target.value))}
              className="w-full nb-slider"
            />
          </div>
          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <label htmlFor="wl-hrsB">하루 근무 시간</label>
              <span className="font-mono-num">{hrsB}시간</span>
            </div>
            <input
              id="wl-hrsB"
              type="range"
              min={3}
              max={8}
              step={1}
              value={hrsB}
              onChange={(e) => setHrsB(Number(e.target.value))}
              className="w-full nb-slider"
            />
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <div className="p-2.5 rounded-lg bg-[#FFFDF7] border-2 border-[#222222]">
              <div className="text-[11px] font-bold">근무시간 기준 시급</div>
              <div className="font-mono-num text-base font-black">{b.hourlyWageWon.toLocaleString()}원</div>
            </div>
            <div className="p-2.5 rounded-lg bg-[#FFFDF7] border-2 border-[#222222]">
              <div className="text-[11px] font-bold">평일 자유 시간</div>
              <div className="font-mono-num text-base font-black">{b.freeHoursPerWorkday}시간</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
