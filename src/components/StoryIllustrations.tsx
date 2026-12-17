import React from 'react';
import { AccentColor } from '../types/economy';

interface IllustrationProps {
  storyId: string;
  accent: AccentColor;
}

/**
 * Custom neo-brutalist editorial SVG artwork for each of the 14 stories.
 * Guarantees crisp rendering on 1920x1080 smartboards with zero external network dependencies.
 */
export const StoryIllustration: React.FC<IllustrationProps> = ({ storyId, accent }) => {
  const renderScene = () => {
    switch (storyId) {
      case 'ep1-s1':
        return (
          <svg viewBox="0 0 360 260" className="w-full h-full" role="img" aria-label="무료 배달 스마트폰 주문 일러스트">
            <rect x="20" y="20" width="320" height="220" rx="18" fill="#FFFDF7" stroke="#222222" strokeWidth="3" />
            {/* Receipt / Phone */}
            <rect x="44" y="42" width="144" height="176" rx="14" fill="#FFFFFF" stroke="#222222" strokeWidth="3" />
            <rect x="58" y="58" width="116" height="44" rx="8" fill={accent} stroke="#222222" strokeWidth="2.5" />
            <text x="116" y="85" textAnchor="middle" fontSize="16" fontWeight="900" fill="#222222">배달비 0원</text>
            <line x1="58" y1="118" x2="174" y2="118" stroke="#222222" strokeWidth="2.5" strokeDasharray="5 4" />
            <text x="58" y="142" fontSize="12" fontWeight="700" fill="#222222">치킨 1마리</text>
            <text x="174" y="142" textAnchor="end" fontSize="12" fontWeight="700" fill="#222222">?</text>
            <text x="58" y="165" fontSize="12" fontWeight="700" fill="#222222">배달 기사</text>
            <text x="174" y="165" textAnchor="end" fontSize="12" fontWeight="700" fill="#222222">배달 중</text>
            <rect x="58" y="182" width="116" height="24" rx="6" fill="#222222" />
            <text x="116" y="198" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFF5DF">누가 부담할까?</text>
            {/* Delivery box & scooter wheel */}
            <circle cx="255" cy="175" r="34" fill="#A8D7F5" stroke="#222222" strokeWidth="3" />
            <circle cx="255" cy="175" r="14" fill="#FFF5DF" stroke="#222222" strokeWidth="2.5" />
            <rect x="220" y="85" width="76" height="58" rx="10" fill="#F6B17D" stroke="#222222" strokeWidth="3" />
            <text x="258" y="119" textAnchor="middle" fontSize="15" fontWeight="900" fill="#222222">DELIVERY</text>
            <path d="M200 105 L215 105 M194 120 L214 120" stroke="#222222" strokeWidth="3" strokeLinecap="round" />
          </svg>
        );
      case 'ep1-s2':
        return (
          <svg viewBox="0 0 360 260" className="w-full h-full" role="img" aria-label="초저가 균일가 매장과 대량 생산 일러스트">
            <rect x="20" y="20" width="320" height="220" rx="18" fill="#FFFDF7" stroke="#222222" strokeWidth="3" />
            {/* Price tags */}
            <g transform="translate(46,48)">
              <rect width="84" height="62" rx="10" fill={accent} stroke="#222222" strokeWidth="3" />
              <text x="42" y="38" textAnchor="middle" fontSize="18" fontWeight="900" fill="#222222">1,000원</text>
            </g>
            <g transform="translate(142,40)">
              <rect width="84" height="62" rx="10" fill="#F8CF54" stroke="#222222" strokeWidth="3" />
              <text x="42" y="38" textAnchor="middle" fontSize="18" fontWeight="900" fill="#222222">2,000원</text>
            </g>
            <g transform="translate(238,52)">
              <rect width="84" height="62" rx="10" fill="#F7B4C8" stroke="#222222" strokeWidth="3" />
              <text x="42" y="38" textAnchor="middle" fontSize="18" fontWeight="900" fill="#222222">3,000원</text>
            </g>
            {/* Factory boxes */}
            <rect x="52" y="140" width="54" height="54" rx="8" fill="#BCE3B0" stroke="#222222" strokeWidth="3" />
            <rect x="116" y="140" width="54" height="54" rx="8" fill="#BCE3B0" stroke="#222222" strokeWidth="3" />
            <rect x="180" y="140" width="54" height="54" rx="8" fill="#BCE3B0" stroke="#222222" strokeWidth="3" />
            <path d="M248 167 L305 167 M292 154 L306 167 L292 180" stroke="#222222" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <text x="145" y="220" textAnchor="middle" fontSize="13" fontWeight="800" fill="#222222">대량 생산 · 대량 주문 = 단가 하락</text>
          </svg>
        );
      case 'ep1-s3':
        return (
          <svg viewBox="0 0 360 260" className="w-full h-full" role="img" aria-label="한정판 포토카드 희소성 일러스트">
            <rect x="20" y="20" width="320" height="220" rx="18" fill="#FFFDF7" stroke="#222222" strokeWidth="3" />
            {/* Card */}
            <g transform="translate(65, 42) rotate(-5)">
              <rect width="112" height="156" rx="12" fill={accent} stroke="#222222" strokeWidth="3" />
              <rect x="14" y="16" width="84" height="92" rx="8" fill="#FFF5DF" stroke="#222222" strokeWidth="2.5" />
              <polygon points="56,34 65,54 87,56 70,70 75,92 56,80 37,92 42,70 25,56 47,54" fill="#F8CF54" stroke="#222222" strokeWidth="2.5" />
              <text x="56" y="136" textAnchor="middle" fontSize="13" fontWeight="900" fill="#222222">LIMITED 1/100</text>
            </g>
            {/* Demand arrows */}
            <rect x="208" y="60" width="108" height="44" rx="10" fill="#FFFFFF" stroke="#222222" strokeWidth="3" />
            <text x="262" y="87" textAnchor="middle" fontSize="14" fontWeight="900" fill="#222222">원가: 몇백 원?</text>
            <rect x="208" y="128" width="108" height="54" rx="10" fill="#F8CF54" stroke="#222222" strokeWidth="3" />
            <text x="262" y="152" textAnchor="middle" fontSize="13" fontWeight="800" fill="#222222">희소성 + 팬덤</text>
            <text x="262" y="172" textAnchor="middle" fontSize="15" fontWeight="900" fill="#222222">가치 급상승!</text>
          </svg>
        );
      case 'ep1-s4':
        return (
          <svg viewBox="0 0 360 260" className="w-full h-full" role="img" aria-label="매달 반복되는 구독 결제 일러스트">
            <rect x="20" y="20" width="320" height="220" rx="18" fill="#FFFDF7" stroke="#222222" strokeWidth="3" />
            <rect x="52" y="48" width="256" height="44" rx="10" fill={accent} stroke="#222222" strokeWidth="3" />
            <text x="72" y="76" fontSize="15" fontWeight="900" fill="#222222">매월 자동결제</text>
            <text x="290" y="76" textAnchor="end" fontSize="15" fontWeight="900" fill="#222222">D-DAY</text>
            <rect x="52" y="108" width="76" height="72" rx="10" fill="#F8CF54" stroke="#222222" strokeWidth="2.5" />
            <text x="90" y="142" textAnchor="middle" fontSize="14" fontWeight="900" fill="#222222">영상</text>
            <text x="90" y="164" textAnchor="middle" fontSize="12" fontWeight="700" fill="#222222">월 13,500</text>
            <rect x="142" y="108" width="76" height="72" rx="10" fill="#A8D7F5" stroke="#222222" strokeWidth="2.5" />
            <text x="180" y="142" textAnchor="middle" fontSize="14" fontWeight="900" fill="#222222">음악</text>
            <text x="180" y="164" textAnchor="middle" fontSize="12" fontWeight="700" fill="#222222">월 10,900</text>
            <rect x="232" y="108" width="76" height="72" rx="10" fill="#F7B4C8" stroke="#222222" strokeWidth="2.5" />
            <text x="270" y="142" textAnchor="middle" fontSize="14" fontWeight="900" fill="#222222">AI</text>
            <text x="270" y="164" textAnchor="middle" fontSize="12" fontWeight="700" fill="#222222">월 29,000</text>
            <text x="180" y="216" textAnchor="middle" fontSize="14" fontWeight="900" fill="#222222">작은 월정액 × 12개월 = 큰 고정 지출</text>
          </svg>
        );
      case 'ep1-s5':
        return (
          <svg viewBox="0 0 360 260" className="w-full h-full" role="img" aria-label="알고리즘과 관심 경제 일러스트">
            <rect x="20" y="20" width="320" height="220" rx="18" fill="#FFFDF7" stroke="#222222" strokeWidth="3" />
            {/* Eye / Attention */}
            <path d="M55 130 Q125 65 195 130 Q125 195 55 130 Z" fill={accent} stroke="#222222" strokeWidth="3" />
            <circle cx="125" cy="130" r="24" fill="#FFF5DF" stroke="#222222" strokeWidth="3" />
            <circle cx="125" cy="130" r="10" fill="#222222" />
            {/* Nodes */}
            <rect x="224" y="55" width="90" height="38" rx="8" fill="#F8CF54" stroke="#222222" strokeWidth="2.5" />
            <text x="269" y="79" textAnchor="middle" fontSize="13" fontWeight="900" fill="#222222">체류 시간</text>
            <rect x="224" y="111" width="90" height="38" rx="8" fill="#F7B4C8" stroke="#222222" strokeWidth="2.5" />
            <text x="269" y="135" textAnchor="middle" fontSize="13" fontWeight="900" fill="#222222">맞춤 추천</text>
            <rect x="224" y="167" width="90" height="38" rx="8" fill="#A8D7F5" stroke="#222222" strokeWidth="2.5" />
            <text x="269" y="191" textAnchor="middle" fontSize="13" fontWeight="900" fill="#222222">광고 수익</text>
            <path d="M195 130 L224 74 M195 130 L224 130 M195 130 L224 186" stroke="#222222" strokeWidth="2.5" />
          </svg>
        );
      case 'ep1-s6':
        return (
          <svg viewBox="0 0 360 260" className="w-full h-full" role="img" aria-label="무료 게임 부분 유료화 일러스트">
            <rect x="20" y="20" width="320" height="220" rx="18" fill="#FFFDF7" stroke="#222222" strokeWidth="3" />
            {/* Gamepad */}
            <rect x="58" y="78" width="144" height="86" rx="28" fill={accent} stroke="#222222" strokeWidth="3" />
            <path d="M96 105 V137 M80 121 H112" stroke="#222222" strokeWidth="6" strokeLinecap="round" />
            <circle cx="158" cy="112" r="7" fill="#FFF5DF" stroke="#222222" strokeWidth="2.5" />
            <circle cx="174" cy="128" r="7" fill="#F8CF54" stroke="#222222" strokeWidth="2.5" />
            <rect x="220" y="64" width="94" height="48" rx="10" fill="#BCE3B0" stroke="#222222" strokeWidth="3" />
            <text x="267" y="93" textAnchor="middle" fontSize="14" fontWeight="900" fill="#222222">설치 0원</text>
            <rect x="220" y="132" width="94" height="58" rx="10" fill="#C5BAF4" stroke="#222222" strokeWidth="3" />
            <text x="267" y="157" textAnchor="middle" fontSize="13" fontWeight="900" fill="#222222">스킨 · 패스</text>
            <text x="267" y="177" textAnchor="middle" fontSize="12" fontWeight="700" fill="#222222">부분 유료화</text>
          </svg>
        );
      case 'ep1-s7':
        return (
          <svg viewBox="0 0 360 260" className="w-full h-full" role="img" aria-label="1+1 행사 소비 심리 일러스트">
            <rect x="20" y="20" width="320" height="220" rx="18" fill="#FFFDF7" stroke="#222222" strokeWidth="3" />
            {/* Two bottles */}
            <rect x="75" y="75" width="48" height="120" rx="12" fill={accent} stroke="#222222" strokeWidth="3" />
            <rect x="89" y="55" width="20" height="20" rx="4" fill="#222222" />
            <rect x="145" y="75" width="48" height="120" rx="12" fill="#FFF5DF" stroke="#222222" strokeWidth="3" strokeDasharray="6 4" />
            <rect x="159" y="55" width="20" height="20" rx="4" fill="#222222" />
            <rect x="218" y="62" width="92" height="56" rx="12" fill="#F8CF54" stroke="#222222" strokeWidth="3" />
            <text x="264" y="97" textAnchor="middle" fontSize="22" fontWeight="900" fill="#222222">1 + 1</text>
            <text x="264" y="156" textAnchor="middle" fontSize="13" fontWeight="900" fill="#222222">진짜 절약?</text>
            <text x="264" y="177" textAnchor="middle" fontSize="13" fontWeight="700" fill="#222222">아니면 과소비?</text>
          </svg>
        );
      case 'ep2-s1':
        return (
          <svg viewBox="0 0 360 260" className="w-full h-full" role="img" aria-label="AI와 인간 협업 일러스트">
            <rect x="20" y="20" width="320" height="220" rx="18" fill="#FFFDF7" stroke="#222222" strokeWidth="3" />
            <rect x="52" y="66" width="106" height="110" rx="16" fill={accent} stroke="#222222" strokeWidth="3" />
            <text x="105" y="116" textAnchor="middle" fontSize="20" fontWeight="900" fill="#222222">AI</text>
            <text x="105" y="142" textAnchor="middle" fontSize="12" fontWeight="800" fill="#222222">반복·정리·초안</text>
            <text x="180" y="128" textAnchor="middle" fontSize="24" fontWeight="900" fill="#222222">×</text>
            <rect x="202" y="66" width="106" height="110" rx="16" fill="#F8CF54" stroke="#222222" strokeWidth="3" />
            <text x="255" y="116" textAnchor="middle" fontSize="20" fontWeight="900" fill="#222222">HUMAN</text>
            <text x="255" y="142" textAnchor="middle" fontSize="12" fontWeight="800" fill="#222222">판단·공감·책임</text>
            <text x="180" y="212" textAnchor="middle" fontSize="13" fontWeight="900" fill="#222222">직업 통째가 아니라 "세부 업무"의 재편</text>
          </svg>
        );
      case 'ep2-s2':
        return (
          <svg viewBox="0 0 360 260" className="w-full h-full" role="img" aria-label="월급 300만원 세전과 실수령액 일러스트">
            <rect x="20" y="20" width="320" height="220" rx="18" fill="#FFFDF7" stroke="#222222" strokeWidth="3" />
            <rect x="48" y="54" width="264" height="48" rx="10" fill={accent} stroke="#222222" strokeWidth="3" />
            <text x="180" y="84" textAnchor="middle" fontSize="17" fontWeight="900" fill="#222222">계약서 월급: 300만 원 (세전)</text>
            <rect x="48" y="122" width="80" height="82" rx="10" fill="#F7B4C8" stroke="#222222" strokeWidth="2.5" />
            <text x="88" y="156" textAnchor="middle" fontSize="13" fontWeight="900" fill="#222222">세금·보험</text>
            <text x="88" y="178" textAnchor="middle" fontSize="12" fontWeight="700" fill="#222222">공제</text>
            <rect x="138" y="122" width="84" height="82" rx="10" fill="#F8CF54" stroke="#222222" strokeWidth="2.5" />
            <text x="180" y="156" textAnchor="middle" fontSize="13" fontWeight="900" fill="#222222">고정 지출</text>
            <text x="180" y="178" textAnchor="middle" fontSize="12" fontWeight="700" fill="#222222">월세·식비</text>
            <rect x="232" y="122" width="80" height="82" rx="10" fill="#A8D7F5" stroke="#222222" strokeWidth="2.5" />
            <text x="272" y="156" textAnchor="middle" fontSize="13" fontWeight="900" fill="#222222">저축</text>
            <text x="272" y="178" textAnchor="middle" fontSize="12" fontWeight="700" fill="#222222">남은 돈</text>
          </svg>
        );
      case 'ep2-s3':
        return (
          <svg viewBox="0 0 360 260" className="w-full h-full" role="img" aria-label="지금 1억원 대 10년 후 2억원 일러스트">
            <rect x="20" y="20" width="320" height="220" rx="18" fill="#FFFDF7" stroke="#222222" strokeWidth="3" />
            <rect x="46" y="106" width="98" height="88" rx="12" fill={accent} stroke="#222222" strokeWidth="3" />
            <text x="95" y="144" textAnchor="middle" fontSize="13" fontWeight="800" fill="#222222">지금</text>
            <text x="95" y="170" textAnchor="middle" fontSize="19" fontWeight="900" fill="#222222">1억 원</text>
            <text x="174" y="155" textAnchor="middle" fontSize="18" fontWeight="900" fill="#222222">VS</text>
            <rect x="202" y="54" width="112" height="140" rx="12" fill="#A8D7F5" stroke="#222222" strokeWidth="3" />
            <text x="258" y="108" textAnchor="middle" fontSize="13" fontWeight="800" fill="#222222">10년 후</text>
            <text x="258" y="138" textAnchor="middle" fontSize="19" fontWeight="900" fill="#222222">2억 원</text>
            <text x="258" y="168" textAnchor="middle" fontSize="11" fontWeight="700" fill="#222222">물가 + 복리 변수</text>
          </svg>
        );
      case 'ep2-s4':
        return (
          <svg viewBox="0 0 360 260" className="w-full h-full" role="img" aria-label="월세와 대출 주택 구매 비교 일러스트">
            <rect x="20" y="20" width="320" height="220" rx="18" fill="#FFFDF7" stroke="#222222" strokeWidth="3" />
            {/* House */}
            <polygon points="115,52 50,108 180,108" fill={accent} stroke="#222222" strokeWidth="3" strokeLinejoin="round" />
            <rect x="64" y="108" width="102" height="86" fill="#FFFFFF" stroke="#222222" strokeWidth="3" />
            <rect x="98" y="142" width="34" height="52" fill="#222222" />
            <rect x="206" y="72" width="108" height="48" rx="10" fill="#A8D7F5" stroke="#222222" strokeWidth="3" />
            <text x="260" y="102" textAnchor="middle" fontSize="14" fontWeight="900" fill="#222222">자산 vs 부채</text>
            <rect x="206" y="138" width="108" height="56" rx="10" fill="#F7B4C8" stroke="#222222" strokeWidth="3" />
            <text x="260" y="164" textAnchor="middle" fontSize="13" fontWeight="900" fill="#222222">금리 · 유동성</text>
            <text x="260" y="182" textAnchor="middle" fontSize="12" fontWeight="700" fill="#222222">기회비용</text>
          </svg>
        );
      case 'ep2-s5':
        return (
          <svg viewBox="0 0 360 260" className="w-full h-full" role="img" aria-label="주가 하락과 평가가치 일러스트">
            <rect x="20" y="20" width="320" height="220" rx="18" fill="#FFFDF7" stroke="#222222" strokeWidth="3" />
            <polyline points="55,80 115,65 170,118 225,105 295,168" fill="none" stroke="#222222" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="295" cy="168" r="9" fill={accent} stroke="#222222" strokeWidth="3" />
            <rect x="52" y="178" width="256" height="38" rx="8" fill="#F8CF54" stroke="#222222" strokeWidth="2.5" />
            <text x="180" y="202" textAnchor="middle" fontSize="14" fontWeight="900" fill="#222222">평가 가치 변동 ≠ 현금 이동</text>
          </svg>
        );
      case 'ep2-s6':
        return (
          <svg viewBox="0 0 360 260" className="w-full h-full" role="img" aria-label="화폐량과 상품 공급 일러스트">
            <rect x="20" y="20" width="320" height="220" rx="18" fill="#FFFDF7" stroke="#222222" strokeWidth="3" />
            <rect x="46" y="64" width="118" height="74" rx="12" fill={accent} stroke="#222222" strokeWidth="3" />
            <text x="105" y="96" textAnchor="middle" fontSize="15" fontWeight="900" fill="#222222">1억 원 지급</text>
            <text x="105" y="118" textAnchor="middle" fontSize="12" fontWeight="700" fill="#222222">화폐량 · 수요 ↑</text>
            <text x="180" y="108" textAnchor="middle" fontSize="20" fontWeight="900" fill="#222222">vs</text>
            <rect x="196" y="64" width="118" height="74" rx="12" fill="#BCE3B0" stroke="#222222" strokeWidth="3" />
            <text x="255" y="96" textAnchor="middle" fontSize="15" fontWeight="900" fill="#222222">상품 생산</text>
            <text x="255" y="118" textAnchor="middle" fontSize="12" fontWeight="700" fill="#222222">실물 공급량은?</text>
            <rect x="76" y="162" width="208" height="44" rx="10" fill="#FFF5DF" stroke="#222222" strokeWidth="2.5" />
            <text x="180" y="189" textAnchor="middle" fontSize="14" fontWeight="900" fill="#222222">물가와 실질 구매력의 균형</text>
          </svg>
        );
      case 'ep2-s7':
      default:
        return (
          <svg viewBox="0 0 360 260" className="w-full h-full" role="img" aria-label="소득과 여가 균형 저울 일러스트">
            <rect x="20" y="20" width="320" height="220" rx="18" fill="#FFFDF7" stroke="#222222" strokeWidth="3" />
            <line x1="180" y1="62" x2="180" y2="195" stroke="#222222" strokeWidth="4" />
            <line x1="78" y1="100" x2="282" y2="100" stroke="#222222" strokeWidth="4" />
            <rect x="140" y="195" width="80" height="16" rx="6" fill="#222222" />
            <rect x="44" y="112" width="96" height="58" rx="10" fill="#F8CF54" stroke="#222222" strokeWidth="3" />
            <text x="92" y="139" textAnchor="middle" fontSize="14" fontWeight="900" fill="#222222">소득 1억</text>
            <text x="92" y="158" textAnchor="middle" fontSize="11" fontWeight="700" fill="#222222">높은 보상</text>
            <rect x="220" y="112" width="96" height="58" rx="10" fill={accent} stroke="#222222" strokeWidth="3" />
            <text x="268" y="139" textAnchor="middle" fontSize="14" fontWeight="900" fill="#222222">하루 4시간</text>
            <text x="268" y="158" textAnchor="middle" fontSize="11" fontWeight="700" fill="#222222">풍요로운 여가</text>
          </svg>
        );
    }
  };

  return <div className="w-full h-full flex items-center justify-center">{renderScene()}</div>;
};
