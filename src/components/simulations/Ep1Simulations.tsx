import React, { useState } from 'react';
import {
  calculateScaleEconomics,
  calculateScarcityMarket,
  calculateSubscriptionSummary,
  calculateFreemiumRevenue,
  calculateOnePlusOneChoice,
  SubscriptionItemInput,
} from '../../utils/simulations';

/* --------------------------------------------------------------------------
 * EP1-S1: 무료 배달 비용 흐름도 & 가상 주문 사례 비교
 * -------------------------------------------------------------------------- */
export const DeliveryFlowSim: React.FC = () => {
  type ScenarioKey = 'promo' | 'merchant' | 'membership';
  const [scenario, setScenario] = useState<ScenarioKey>('promo');

  const scenarios: Record<
    ScenarioKey,
    {
      label: string;
      desc: string;
      menuPrice: number;
      consumerDeliveryFee: number;
      riderCost: number;
      platformNet: number;
      merchantNet: number;
      consumerTotal: number;
      highlight: string;
    }
  > = {
    promo: {
      label: '시나리오 A · 플랫폼 할인 경쟁형',
      desc: '플랫폼이 신규·단골 고객을 잡기 위해 배달비 일부를 마케팅 비용으로 직접 지원합니다.',
      menuPrice: 20000,
      consumerDeliveryFee: 0,
      riderCost: 3500,
      platformNet: -500,
      merchantNet: 17000,
      consumerTotal: 20000,
      highlight: '소비자는 20,000원만 내지만 플랫폼이 마케팅 적자를 감수하며 기사 비용을 메웁니다.',
    },
    merchant: {
      label: '시나리오 B · 음식점·가격 분담형',
      desc: '앱 전용 가격이나 최소 주문 금액 조정, 가맹점 배달 분담금으로 배달 비용을 충당합니다.',
      menuPrice: 22000,
      consumerDeliveryFee: 0,
      riderCost: 3500,
      platformNet: 1500,
      merchantNet: 17000,
      consumerTotal: 22000,
      highlight: '결제창 배달비는 0원이지만 메뉴 가격에 배달 원가 일부가 반영될 수 있습니다.',
    },
    membership: {
      label: '시나리오 C · 유료 멤버십·광고 결합형',
      desc: '월정액 멤버십 회비와 앱 내 상단 광고 수익을 합쳐 무료 배달 혜택을 유지합니다.',
      menuPrice: 20000,
      consumerDeliveryFee: 0,
      riderCost: 3500,
      platformNet: 1200,
      merchantNet: 16500,
      consumerTotal: 20000,
      highlight: '건당 배달비 대신 월 구독 회비와 가게의 광고비·수수료가 배달망을 지탱합니다.',
    },
  };

  const cur = scenarios[scenario];

  return (
    <div className="bg-[#FFFDF7] nb-card rounded-2xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-extrabold text-[#222222]/70">
            가상 교육용 모형 · 20,000원대 치킨 주문 사례
          </span>
          <h4 className="text-lg font-black text-[#222222]">
            배달 플랫폼 4자 거래 흐름 &amp; 비용 분담 비교
          </h4>
        </div>
        <div className="flex flex-wrap gap-2">
          {(['promo', 'merchant', 'membership'] as ScenarioKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setScenario(key)}
              className={`px-3 py-1.5 text-xs font-extrabold rounded-lg border-2 border-[#222222] transition-colors cursor-pointer whitespace-nowrap ${
                scenario === key
                  ? 'bg-[#222222] text-[#F8CF54]'
                  : 'bg-[#FFF5DF] text-[#222222] hover:bg-[#F8CF54]/50'
              }`}
            >
              {key === 'promo'
                ? 'A. 플랫폼 지원형'
                : key === 'merchant'
                  ? 'B. 가격·가게 분담형'
                  : 'C. 멤버십·광고형'}
            </button>
          ))}
        </div>
      </div>

      {/* 4-Node Flow */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 items-stretch">
        <div className="p-3.5 rounded-xl border-2 border-[#222222] bg-[#F8CF54]/45 flex flex-col justify-between">
          <div className="text-xs font-extrabold text-[#222222]/75">1. 소비자</div>
          <div className="font-mono-num text-xl font-black text-[#222222] mt-1">
            {cur.consumerTotal.toLocaleString()}원
          </div>
          <div className="text-xs font-bold mt-1">
            표시 배달비: 0원 {scenario === 'membership' ? '(+월 멤버십)' : ''}
          </div>
        </div>
        <div className="p-3.5 rounded-xl border-2 border-[#222222] bg-[#A8D7F5]/45 flex flex-col justify-between">
          <div className="text-xs font-extrabold text-[#222222]/75">2. 배달 플랫폼</div>
          <div className="font-mono-num text-xl font-black text-[#222222] mt-1">
            {cur.platformNet >= 0 ? `+${cur.platformNet.toLocaleString()}원` : `${cur.platformNet.toLocaleString()}원`}
          </div>
          <div className="text-xs font-bold mt-1">
            {cur.platformNet < 0 ? '고객 확보용 프로모션 적자' : '수수료·광고·구독 정산'}
          </div>
        </div>
        <div className="p-3.5 rounded-xl border-2 border-[#222222] bg-[#BCE3B0]/45 flex flex-col justify-between">
          <div className="text-xs font-extrabold text-[#222222]/75">3. 음식점</div>
          <div className="font-mono-num text-xl font-black text-[#222222] mt-1">
            {cur.merchantNet.toLocaleString()}원
          </div>
          <div className="text-xs font-bold mt-1">수수료·분담금 제외 매출</div>
        </div>
        <div className="p-3.5 rounded-xl border-2 border-[#222222] bg-[#F7B4C8]/45 flex flex-col justify-between">
          <div className="text-xs font-extrabold text-[#222222]/75">4. 배달 기사</div>
          <div className="font-mono-num text-xl font-black text-[#222222] mt-1">
            +{cur.riderCost.toLocaleString()}원
          </div>
          <div className="text-xs font-bold mt-1">실제 이동·노동 보상</div>
        </div>
      </div>

      <div className="p-3.5 rounded-xl bg-[#FFF5DF] border-2 border-[#222222] text-sm font-bold text-[#222222]">
        {cur.label}: {cur.highlight}
      </div>
      <p className="text-xs text-[#222222]/75 font-medium">
        * 가정 및 한계: 실제 배달비·중개수수료는 플랫폼 요금제, 거리, 프로모션 시기에 따라 다르며 위 금액은 구조 비교를 위한 가상 예시입니다.
      </p>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * EP1-S2: 규모의 경제 (생산량 & 평균 비용 그래프)
 * -------------------------------------------------------------------------- */
export const ScaleEconomicsSim: React.FC = () => {
  const [fixedCostMan, setFixedCostMan] = useState(1000); // 1,000만 원
  const [varCost, setVarCost] = useState(1500); // 1,500원
  const [quantity, setQuantity] = useState(8000); // 8,000개
  const sellingPrice = 3000;

  const fixedCost = fixedCostMan * 10000;
  const result = calculateScaleEconomics(fixedCost, varCost, quantity, sellingPrice);

  // Curve points from 1,000 to 30,000
  const maxQty = 30000;
  const maxY = 14000;
  const sampleQtys = [1000, 2000, 3500, 5000, 8000, 12000, 18000, 24000, 30000];
  const points = sampleQtys
    .map((q) => {
      const x = 44 + (q / maxQty) * 370;
      const uc = Math.min(maxY, (fixedCost + varCost * q) / q);
      const y = 155 - (uc / maxY) * 130;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  const curX = 44 + (quantity / maxQty) * 370;
  const curY = 155 - (Math.min(maxY, result.unitCost) / maxY) * 130;
  const priceY = 155 - (sellingPrice / maxY) * 130;

  return (
    <div className="bg-[#FFFDF7] nb-card rounded-2xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-extrabold text-[#222222]/70">
            가상 교육용 모형 · 실제 특정 기업 원가 아님
          </span>
          <h4 className="text-lg font-black text-[#222222]">
            생산량 증가에 따른 개당 평균 원가(규모의 경제) 실험
          </h4>
        </div>
        <span className="font-mono-num text-sm font-black px-3 py-1 rounded-lg bg-[#A8D7F5] border-2 border-[#222222]">
          가상 판매가: {sellingPrice.toLocaleString()}원 균일가
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-5 space-y-3">
          <div>
            <div className="flex justify-between text-xs font-extrabold mb-1">
              <label htmlFor="scale-qty">생산·주문 수량</label>
              <span className="font-mono-num">{quantity.toLocaleString()}개</span>
            </div>
            <input
              id="scale-qty"
              type="range"
              min={1000}
              max={30000}
              step={500}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-full nb-slider"
            />
          </div>
          <div>
            <div className="flex justify-between text-xs font-extrabold mb-1">
              <label htmlFor="scale-fixed">설비·금형 고정비</label>
              <span className="font-mono-num">{fixedCostMan.toLocaleString()}만 원</span>
            </div>
            <input
              id="scale-fixed"
              type="range"
              min={400}
              max={2000}
              step={100}
              value={fixedCostMan}
              onChange={(e) => setFixedCostMan(Number(e.target.value))}
              className="w-full nb-slider"
            />
          </div>
          <div>
            <div className="flex justify-between text-xs font-extrabold mb-1">
              <label htmlFor="scale-var">1개당 재료·변동비</label>
              <span className="font-mono-num">{varCost.toLocaleString()}원</span>
            </div>
            <input
              id="scale-var"
              type="range"
              min={800}
              max={2500}
              step={100}
              value={varCost}
              onChange={(e) => setVarCost(Number(e.target.value))}
              className="w-full nb-slider"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <div className="p-3 rounded-xl bg-[#FFF5DF] border-2 border-[#222222]">
              <div className="text-xs font-bold text-[#222222]/75">개당 평균 원가</div>
              <div className="font-mono-num text-lg font-black">
                {Math.round(result.unitCost).toLocaleString()}원
              </div>
            </div>
            <div
              className={`p-3 rounded-xl border-2 border-[#222222] ${
                result.totalProfitAtPrice >= 0 ? 'bg-[#BCE3B0]' : 'bg-[#F7B4C8]'
              }`}
            >
              <div className="text-xs font-bold text-[#222222]/80">
                {result.totalProfitAtPrice >= 0 ? '예상 총이익 (흑자)' : '예상 총손실 (적자)'}
              </div>
              <div className="font-mono-num text-lg font-black">
                {Math.round(result.totalProfitAtPrice / 10000).toLocaleString()}만 원
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#FFF5DF] border-2 border-[#222222] rounded-xl p-3">
          <svg viewBox="0 0 440 185" className="w-full h-auto" role="img" aria-label="생산량과 개당 평균 원가 곡선 그래프">
            <line x1="44" y1="20" x2="44" y2="155" stroke="#222222" strokeWidth="2" />
            <line x1="44" y1="155" x2="420" y2="155" stroke="#222222" strokeWidth="2" />
            {/* Selling price reference line */}
            <line x1="44" y1={priceY} x2="420" y2={priceY} stroke="#222222" strokeWidth="1.5" strokeDasharray="5 4" />
            <text x="416" y={priceY - 5} textAnchor="end" fontSize="10" fontWeight="800" fill="#222222">
              판매가 {sellingPrice.toLocaleString()}원
            </text>
            {/* Curve */}
            <polyline fill="none" stroke="#222222" strokeWidth="3.5" points={points} />
            {/* Current point */}
            <circle cx={curX} cy={curY} r="7" fill="#F8CF54" stroke="#222222" strokeWidth="2.5" />
            <text x="230" y="175" textAnchor="middle" fontSize="11" fontWeight="800" fill="#222222">
              생산 수량 (1,000개 → 30,000개)
            </text>
          </svg>
          <div className="text-xs font-bold text-[#222222]/80 px-1">
            {result.breakEvenUnits
              ? `손익분기 생산량: 약 ${result.breakEvenUnits.toLocaleString()}개 이상 판매 시 흑자 전환`
              : '변동비가 판매가 이상이면 생산량을 늘려도 이익이 나지 않습니다.'}
          </div>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * EP1-S3: 희소성 & 수요·공급 변화 시뮬레이터
 * -------------------------------------------------------------------------- */
export const ScarcityMarketSim: React.FC = () => {
  const [supply, setSupply] = useState(100);
  const [demand, setDemand] = useState(320);
  const basePrice = 20000;

  const market = calculateScarcityMarket(supply, demand, basePrice);
  const statusLabel =
    market.status === 'shortage'
      ? '공급 부족 · 프리미엄 형성'
      : market.status === 'surplus'
        ? '공급 과잉 · 정가 이하 하락'
        : '수요-공급 균형 근처';

  return (
    <div className="bg-[#FFFDF7] nb-card rounded-2xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-extrabold text-[#222222]/70">
            가상 교육용 모형 · 다른 조건이 일정할 때(Ceteris Paribus)
          </span>
          <h4 className="text-lg font-black text-[#222222]">
            한정판 굿즈 공급량 &amp; 구매 희망자 변화 실험 (정가 20,000원)
          </h4>
        </div>
        <span
          className={`text-xs font-black px-3 py-1.5 rounded-lg border-2 border-[#222222] ${
            market.status === 'shortage'
              ? 'bg-[#F7B4C8]'
              : market.status === 'surplus'
                ? 'bg-[#A8D7F5]'
                : 'bg-[#BCE3B0]'
          }`}
        >
          {statusLabel}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-[#FFF5DF] border-2 border-[#222222] space-y-3">
          <div>
            <div className="flex justify-between text-xs font-extrabold mb-1">
              <label htmlFor="scarcity-supply">한정판 공급 수량 (물량)</label>
              <span className="font-mono-num">{supply.toLocaleString()}개</span>
            </div>
            <input
              id="scarcity-supply"
              type="range"
              min={20}
              max={500}
              step={20}
              value={supply}
              onChange={(e) => setSupply(Number(e.target.value))}
              className="w-full nb-slider"
            />
          </div>
          <div>
            <div className="flex justify-between text-xs font-extrabold mb-1">
              <label htmlFor="scarcity-demand">구매 희망자 수 (수요)</label>
              <span className="font-mono-num">{demand.toLocaleString()}명</span>
            </div>
            <input
              id="scarcity-demand"
              type="range"
              min={20}
              max={600}
              step={20}
              value={demand}
              onChange={(e) => setDemand(Number(e.target.value))}
              className="w-full nb-slider"
            />
          </div>
          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                setSupply(60);
                setDemand(480);
              }}
              className="px-2.5 py-1.5 text-xs font-bold bg-[#FFFFFF] border-2 border-[#222222] rounded-lg cursor-pointer hover:bg-[#F7B4C8]/40"
            >
              품절 대란
            </button>
            <button
              type="button"
              onClick={() => {
                setSupply(400);
                setDemand(80);
              }}
              className="px-2.5 py-1.5 text-xs font-bold bg-[#FFFFFF] border-2 border-[#222222] rounded-lg cursor-pointer hover:bg-[#A8D7F5]/40"
            >
              유행 식음 · 재발매
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="p-4 rounded-xl bg-[#F8CF54]/50 border-2 border-[#222222] flex flex-col justify-center">
            <div className="text-xs font-extrabold text-[#222222]/80">가상 리셀 거래가</div>
            <div className="font-mono-num text-2xl font-black mt-1">
              {market.marketPrice.toLocaleString()}원
            </div>
            <div className="font-mono-num text-xs font-extrabold mt-1">
              정가 대비 {market.premiumRate >= 0 ? `+${market.premiumRate}%` : `${market.premiumRate}%`}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-[#FFF5DF] border-2 border-[#222222] flex flex-col justify-center">
            <div className="text-xs font-extrabold text-[#222222]/80">수요 vs 공급 격차</div>
            <div className="font-mono-num text-2xl font-black mt-1">
              {market.excessDemand >= 0
                ? `+${market.excessDemand}명`
                : `${market.excessDemand}개`}
            </div>
            <div className="text-xs font-bold mt-1">
              {market.excessDemand > 0 ? '구매 경쟁 치열' : market.excessDemand < 0 ? '재고 여유' : '균형'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * EP1-S4: 월간·연간 구독료 및 1회 이용당 비용 계산기
 * -------------------------------------------------------------------------- */
const INITIAL_SUBS: SubscriptionItemInput[] = [
  { id: 'ott', name: '영상 스트리밍', monthlyFee: 13500, usesPerMonth: 14, singleUseAlternative: 2500, enabled: true },
  { id: 'music', name: '음악 스트리밍', monthlyFee: 10900, usesPerMonth: 25, singleUseAlternative: 1000, enabled: true },
  { id: 'ai', name: '생성형 AI 서비스', monthlyFee: 29000, usesPerMonth: 4, singleUseAlternative: 3000, enabled: true },
  { id: 'game', name: '게임 멤버십', monthlyFee: 9900, usesPerMonth: 2, singleUseAlternative: 3500, enabled: false },
];

export const SubscriptionCalcSim: React.FC = () => {
  const [subs, setSubs] = useState<SubscriptionItemInput[]>(INITIAL_SUBS);
  const summary = calculateSubscriptionSummary(subs);

  const toggleSub = (id: string) => {
    setSubs((prev) =>
      prev.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s))
    );
  };

  const updateUses = (id: string, uses: number) => {
    setSubs((prev) =>
      prev.map((s) => (s.id === id ? { ...s, usesPerMonth: uses } : s))
    );
  };

  return (
    <div className="bg-[#FFFDF7] nb-card rounded-2xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-xs font-extrabold text-[#222222]/70">
            가상 교육용 모형 · 요금과 단건 대체 비용은 가정치
          </span>
          <h4 className="text-lg font-black text-[#222222]">
            구독 서비스 조합 &amp; 월 이용 횟수별 1회당 비용 계산기
          </h4>
        </div>
        <div className="flex gap-3">
          <div className="px-3.5 py-2 rounded-xl bg-[#C5BAF4] border-2 border-[#222222]">
            <span className="text-xs font-bold block">월 구독 합계</span>
            <span className="font-mono-num text-lg font-black">
              {summary.monthlyTotal.toLocaleString()}원
            </span>
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-[#222222] text-[#F8CF54] border-2 border-[#222222]">
            <span className="text-xs font-bold block text-[#FFF5DF]">연간 누적 지출</span>
            <span className="font-mono-num text-lg font-black">
              {summary.annualTotal.toLocaleString()}원
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {subs.map((item) => {
          const breakdown = summary.itemBreakdowns.find((b) => b.id === item.id);
          return (
            <div
              key={item.id}
              className={`p-3.5 rounded-xl border-2 border-[#222222] transition-colors ${
                item.enabled ? 'bg-[#FFF5DF]' : 'bg-[#FFF5DF]/40 opacity-70'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <button
                  type="button"
                  onClick={() => toggleSub(item.id)}
                  className={`px-3 py-1 rounded-lg border-2 border-[#222222] text-xs font-black cursor-pointer ${
                    item.enabled ? 'bg-[#BCE3B0]' : 'bg-[#FFFFFF]'
                  }`}
                >
                  {item.enabled ? '구독 중 ✓' : '해지됨 +'}
                </button>
                <span className="font-extrabold text-sm">{item.name}</span>
                <span className="font-mono-num text-sm font-black">
                  월 {item.monthlyFee.toLocaleString()}원
                </span>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold">
                  <label htmlFor={`sub-uses-${item.id}`}>월 이용 횟수</label>
                  <span className="font-mono-num">{item.usesPerMonth}회 / 월</span>
                </div>
                <input
                  id={`sub-uses-${item.id}`}
                  type="range"
                  min={0}
                  max={30}
                  step={1}
                  value={item.usesPerMonth}
                  disabled={!item.enabled}
                  onChange={(e) => updateUses(item.id, Number(e.target.value))}
                  className="w-full nb-slider"
                />
              </div>

              {item.enabled && breakdown && (
                <div className="mt-2 flex items-center justify-between text-xs font-extrabold pt-2 border-t border-[#222222]/20">
                  <span>
                    1회당 비용:{' '}
                    <span className="font-mono-num">
                      {breakdown.usesPerMonth === 0
                        ? '미이용 (전액 낭비)'
                        : `${breakdown.costPerUse.toLocaleString()}원`}
                    </span>
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded border border-[#222222] ${
                      breakdown.isSubscriptionCheaper ? 'bg-[#BCE3B0]' : 'bg-[#F7B4C8]'
                    }`}
                  >
                    {breakdown.isSubscriptionCheaper ? '구독 유리' : '개별 이용 권장'}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * EP1-S5: 관심 경제 흐름도 및 광고 타게팅 비교
 * -------------------------------------------------------------------------- */
export const AttentionEconomySim: React.FC = () => {
  const [mode, setMode] = useState<'random' | 'targeted'>('targeted');
  const [activeStep, setActiveStep] = useState<number>(2);

  const flowSteps = [
    {
      title: '1. 콘텐츠 시청',
      detail: '이용자가 무료 숏폼·SNS 영상을 시청하며 시선과 시간을 씁니다.',
    },
    {
      title: '2. 관심 신호 분석',
      detail: '플랫폼 시스템이 시청 시간·좋아요·검색 패턴을 내부적으로 분석합니다.',
    },
    {
      title: '3. 맞춤형 추천',
      detail: '흥미로운 다음 영상을 이어 보여주어 체류 시간을 늘립니다.',
    },
    {
      title: '4. 광고 노출 기회',
      detail:
        mode === 'targeted'
          ? '관심 분야에 맞는 광고를 노출해 클릭·구매 가능성을 높입니다.'
          : '모든 이용자에게 무작위로 같은 광고를 노출해 효율이 낮습니다.',
    },
    {
      title: '5. 플랫폼 수익',
      detail:
        mode === 'targeted'
          ? '광고주에게 높은 광고 효율(노출 기회)을 제공하고 광고비를 받습니다.'
          : '광고 단가가 낮아 무료 서비스와 서버 운영비를 감당하기 어렵습니다.',
    },
  ];

  return (
    <div className="bg-[#FFFDF7] nb-card rounded-2xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-extrabold text-[#222222]/70">
            구조 시각화 · 기업마다 데이터 활용 정책은 다름
          </span>
          <h4 className="text-lg font-black text-[#222222]">
            관심 경제 작동 흐름: 왜 무료 앱이 추천에 집착할까?
          </h4>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setMode('random')}
            className={`px-3 py-1.5 text-xs font-extrabold rounded-lg border-2 border-[#222222] cursor-pointer ${
              mode === 'random' ? 'bg-[#222222] text-[#FFF5DF]' : 'bg-[#FFF5DF]'
            }`}
          >
            무작위 광고 모델
          </button>
          <button
            type="button"
            onClick={() => setMode('targeted')}
            className={`px-3 py-1.5 text-xs font-extrabold rounded-lg border-2 border-[#222222] cursor-pointer ${
              mode === 'targeted' ? 'bg-[#222222] text-[#9EDDD3]' : 'bg-[#FFF5DF]'
            }`}
          >
            관심 기반 맞춤 모델
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
        {flowSteps.map((step, idx) => (
          <button
            key={step.title}
            type="button"
            onClick={() => setActiveStep(idx)}
            className={`text-left p-3 rounded-xl border-2 border-[#222222] transition-all cursor-pointer ${
              activeStep === idx
                ? 'bg-[#9EDDD3] shadow-[3px_3px_0px_#222222] -translate-y-0.5'
                : 'bg-[#FFF5DF] hover:bg-[#FFFFFF]'
            }`}
          >
            <div className="text-xs font-black text-[#222222]">{step.title}</div>
            <p className="text-xs font-medium text-[#222222]/85 mt-1.5 leading-snug">
              {step.detail}
            </p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-bold">
        <div className="p-3 rounded-xl bg-[#FFF5DF] border-2 border-[#222222]">
          체류 시간 영향:{' '}
          <span className="font-mono-num font-black">
            {mode === 'targeted' ? '높음 (관심 콘텐츠 연속 추천)' : '낮음 (흥미 없는 피드)'}
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[#FFF5DF] border-2 border-[#222222]">
          가상 광고 효율:{' '}
          <span className="font-mono-num font-black">
            {mode === 'targeted' ? '고효율 (관심 상품 연결)' : '저효율 (무관심 노출)'}
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[#FFF5DF] border-2 border-[#222222]">
          개인정보 주의점:{' '}
          <span>맞춤 광고 ≠ 무조건 개인정보 매각 (내부 타게팅 활용)</span>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * EP1-S6: 무료 게임 부분 유료화 매출·이익 시뮬레이터
 * -------------------------------------------------------------------------- */
export const FreemiumGameSim: React.FC = () => {
  const [mauMan, setMauMan] = useState(20); // 20만 명
  const [payerRate, setPayerRate] = useState(5); // 5%
  const [arppu, setArppu] = useState(20000); // 20,000원
  const operatingCost = 150_000_000; // 월 1.5억 원 가상 운영비

  const res = calculateFreemiumRevenue(
    mauMan * 10000,
    payerRate,
    arppu,
    operatingCost
  );

  return (
    <div className="bg-[#FFFDF7] nb-card rounded-2xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-extrabold text-[#222222]/70">
            가상 교육용 모형 · 확률형 사행성 요소 없음
          </span>
          <h4 className="text-lg font-black text-[#222222]">
            부분 유료화 게임 가상 매출 &amp; 영업이익 계산기
          </h4>
        </div>
        <span className="font-mono-num text-xs font-black px-3 py-1 rounded-lg bg-[#FFF5DF] border-2 border-[#222222]">
          가정 월 운영·서버비: {(operatingCost / 100_000_000).toFixed(1)}억 원
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <div className="flex justify-between text-xs font-extrabold mb-1">
            <label htmlFor="game-mau">월간 이용자 수 (MAU)</label>
            <span className="font-mono-num">{mauMan}만 명</span>
          </div>
          <input
            id="game-mau"
            type="range"
            min={5}
            max={50}
            step={5}
            value={mauMan}
            onChange={(e) => setMauMan(Number(e.target.value))}
            className="w-full nb-slider"
          />
        </div>
        <div>
          <div className="flex justify-between text-xs font-extrabold mb-1">
            <label htmlFor="game-rate">유료 구매자 비율</label>
            <span className="font-mono-num">{payerRate}%</span>
          </div>
          <input
            id="game-rate"
            type="range"
            min={1}
            max={15}
            step={1}
            value={payerRate}
            onChange={(e) => setPayerRate(Number(e.target.value))}
            className="w-full nb-slider"
          />
        </div>
        <div>
          <div className="flex justify-between text-xs font-extrabold mb-1">
            <label htmlFor="game-arppu">구매자 1인당 월평균 결제액</label>
            <span className="font-mono-num">{arppu.toLocaleString()}원</span>
          </div>
          <input
            id="game-arppu"
            type="range"
            min={5000}
            max={50000}
            step={5000}
            value={arppu}
            onChange={(e) => setArppu(Number(e.target.value))}
            className="w-full nb-slider"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-xl bg-[#FFF5DF] border-2 border-[#222222]">
          <div className="text-xs font-bold text-[#222222]/75">무료 이용자</div>
          <div className="font-mono-num text-lg font-black mt-1">
            {res.freeUsers.toLocaleString()}명
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-[#F6B17D]/45 border-2 border-[#222222]">
          <div className="text-xs font-bold text-[#222222]/75">유료 구매자</div>
          <div className="font-mono-num text-lg font-black mt-1">
            {res.payingUsers.toLocaleString()}명
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-[#A8D7F5]/55 border-2 border-[#222222]">
          <div className="text-xs font-bold text-[#222222]/75">월 가상 매출(총수입)</div>
          <div className="font-mono-num text-lg font-black mt-1">
            {Math.round(res.grossRevenue / 10000).toLocaleString()}만 원
          </div>
        </div>
        <div
          className={`p-3.5 rounded-xl border-2 border-[#222222] ${
            res.operatingProfit >= 0 ? 'bg-[#BCE3B0]' : 'bg-[#F7B4C8]'
          }`}
        >
          <div className="text-xs font-bold text-[#222222]/80">
            월 영업이익 (매출-운영비)
          </div>
          <div className="font-mono-num text-lg font-black mt-1">
            {Math.round(res.operatingProfit / 10000).toLocaleString()}만 원
          </div>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * EP1-S7: 1+1 / 2+1 단위 가격 vs 총지출 비교기
 * -------------------------------------------------------------------------- */
export const OnePlusOneSim: React.FC = () => {
  const [unitPrice, setUnitPrice] = useState(2000);
  const [neededQty, setNeededQty] = useState(1);
  const [promoType, setPromoType] = useState<'single' | 'onePlusOne' | 'bundle3'>('onePlusOne');

  const calc = calculateOnePlusOneChoice(unitPrice, neededQty, promoType);

  return (
    <div className="bg-[#FFFDF7] nb-card rounded-2xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-extrabold text-[#222222]/70">
            가상 편의점 선택 실험
          </span>
          <h4 className="text-lg font-black text-[#222222]">
            단위 가격 vs 총지출 &amp; 실제 필요 수량 비교
          </h4>
        </div>
        <div className="flex gap-2">
          {(
            [
              { id: 'single', label: '정가 단품' },
              { id: 'onePlusOne', label: '1+1 행사' },
              { id: 'bundle3', label: '2+1 행사' },
            ] as const
          ).map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setPromoType(btn.id)}
              className={`px-3 py-1.5 text-xs font-extrabold rounded-lg border-2 border-[#222222] cursor-pointer ${
                promoType === btn.id
                  ? 'bg-[#222222] text-[#BCE3B0]'
                  : 'bg-[#FFF5DF] text-[#222222]'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-3 p-4 rounded-xl bg-[#FFF5DF] border-2 border-[#222222]">
          <div>
            <div className="flex justify-between text-xs font-extrabold mb-1">
              <label htmlFor="opo-price">음료 1병 정상 가격</label>
              <span className="font-mono-num">{unitPrice.toLocaleString()}원</span>
            </div>
            <input
              id="opo-price"
              type="range"
              min={1000}
              max={4000}
              step={500}
              value={unitPrice}
              onChange={(e) => setUnitPrice(Number(e.target.value))}
              className="w-full nb-slider"
            />
          </div>
          <div>
            <div className="flex justify-between text-xs font-extrabold mb-1">
              <label htmlFor="opo-needed">내가 진짜 필요한 수량</label>
              <span className="font-mono-num">{neededQty}개</span>
            </div>
            <input
              id="opo-needed"
              type="range"
              min={1}
              max={4}
              step={1}
              value={neededQty}
              onChange={(e) => setNeededQty(Number(e.target.value))}
              className="w-full nb-slider"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="p-3.5 rounded-xl bg-[#BCE3B0]/60 border-2 border-[#222222]">
            <div className="text-xs font-bold text-[#222222]/80">표시 개당 가격(단위 가격)</div>
            <div className="font-mono-num text-xl font-black mt-1">
              {calc.unitPricePaid.toLocaleString()}원
            </div>
            <div className="text-xs font-bold mt-1">집어 온 수량: {calc.purchasedQty}개</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#F8CF54]/60 border-2 border-[#222222]">
            <div className="text-xs font-bold text-[#222222]/80">내가 지불한 총지출</div>
            <div className="font-mono-num text-xl font-black mt-1">
              {calc.totalPaid.toLocaleString()}원
            </div>
            <div className="text-xs font-bold mt-1">
              단품 구매 대비 {calc.extraSpend > 0 ? `+${calc.extraSpend.toLocaleString()}원 추가 지출` : `${Math.abs(calc.extraSpend).toLocaleString()}원 절약`}
            </div>
          </div>
          <div className="col-span-2 p-3 rounded-xl bg-[#FFF5DF] border-2 border-[#222222] text-xs font-extrabold flex items-center justify-between">
            <span>
              남는(불필요한) 수량: <span className="font-mono-num">{calc.unusedQty}개</span>
            </span>
            <span>
              필요 수량 기준 체감 1개 가격:{' '}
              <span className="font-mono-num">{calc.effectiveCostPerNeeded.toLocaleString()}원</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
