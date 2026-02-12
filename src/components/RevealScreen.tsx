import React, { useState, useEffect } from 'react';
import { CoinIcon, LeverIcon, CapsuleIcon, SparkleIcon } from './BrandIcons';

interface RevealScreenProps {
  birthYear: number;
  itemName: string;
  itemColor: string;
  onRevealComplete: () => void;
}

const RevealScreen: React.FC<RevealScreenProps> = ({ birthYear, itemName, itemColor, onRevealComplete }) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 1000);
    const t2 = setTimeout(() => setPhase(2), 2000);
    const t3 = setTimeout(() => setPhase(3), 3200);
    const t4 = setTimeout(() => onRevealComplete(), 4000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onRevealComplete]);

  return (
    <div className="reveal-container">
      {/* Phase 0: Coin insert */}
      {phase === 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div className="coin-insert-anim">
            <CoinIcon size={80} />
          </div>
          <p className="phase-text" style={{ marginTop: 24 }}>짤그랑!</p>
          <p className="phase-subtext">동전이 들어갑니다...</p>
        </div>
      )}

      {/* Phase 1: Lever rotate */}
      {phase === 1 && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div className="lever-rotate-anim">
            <LeverIcon size={60} />
          </div>
          <p className="phase-text" style={{ marginTop: 24 }}>드르르르...</p>
          <p className="phase-subtext">레버를 돌립니다</p>
        </div>
      )}

      {/* Phase 2: Capsule roll */}
      {phase === 2 && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div className="capsule-roll-anim">
            <CapsuleIcon size={80} color={itemColor} />
          </div>
          <p className="phase-text" style={{ marginTop: 24 }}>데구르르...</p>
          <p className="phase-subtext">{birthYear}년생의 추억이 굴러옵니다</p>
        </div>
      )}

      {/* Phase 3: Capsule open + item reveal */}
      {phase === 3 && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
          <div className="light-burst" />
          <div className="capsule-open-anim" style={{ position: 'absolute' }}>
            <CapsuleIcon size={80} color={itemColor} />
          </div>
          <div className="item-reveal-anim" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <SparkleIcon size={48} />
            <p className="phase-text" style={{ marginTop: 16, color: itemColor }}>{itemName}</p>
          </div>
          <p className="phase-subtext" style={{ marginTop: 12 }}>추억 발견!</p>
          {/* Confetti */}
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="confetti-piece"
              style={{
                left: `${20 + Math.random() * 60}%`,
                top: '30%',
                background: ['#FFB6C1', '#9ACD32', '#4169E1', '#FFD700', '#DA70D6', '#FF8C00'][i % 6],
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default RevealScreen;
