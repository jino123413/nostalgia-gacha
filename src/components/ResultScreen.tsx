import React, { useState } from 'react';
import { GachaResult } from '../types';
import { CapsuleIcon } from './BrandIcons';

interface ResultScreenProps {
  result: GachaResult;
  onRetry: () => void;
  onCollection: () => void;
  adLoading: boolean;
}

const ResultScreen: React.FC<ResultScreenProps> = ({ result, onRetry, onCollection }) => {
  const [showFallback, setShowFallback] = useState(false);
  const { item } = result;

  const handleShare = async () => {
    const shareText = `${result.birthYear}년생 오늘의 추억: ${item.name}\n\n"${item.memoryQuote}"\n\n나도 뽑아보기 \uD83D\uDC49`;
    try {
      const { share } = await import('@apps-in-toss/web-framework');
      await share({ text: shareText });
    } catch {
      try {
        await navigator.share({ text: shareText });
      } catch {
        await navigator.clipboard.writeText(shareText);
      }
    }
  };

  return (
    <main className="pt-14 px-5 pb-8 fade-in" style={{ position: 'relative', zIndex: 1 }}>
      {/* Header */}
      <p style={{ textAlign: 'center', fontSize: 15, color: 'var(--text-secondary)', marginTop: 16 }}>
        {result.birthYear}년생의 오늘의 추억
      </p>

      {/* Result card */}
      <div className="result-card" style={{ marginTop: 16 }}>
        {/* Item image area */}
        <div className="item-image-container" style={{ background: item.themeColor + '20' }}>
          {!showFallback && (
            <img
              src={`/items/${item.id}.png`}
              alt={item.name}
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none';
                setShowFallback(true);
              }}
            />
          )}
          {showFallback && <CapsuleIcon size={80} color={item.themeColor} />}
        </div>

        {/* Item name badge */}
        <div style={{ textAlign: 'center', marginTop: 16 }}>
          <span className="item-badge" style={{ background: item.themeColor + '20', color: item.themeColor }}>
            {item.name}
          </span>
        </div>

        {/* Era tag + category */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 12 }}>
          <span className="era-tag">{item.era}</span>
          <span className="category-badge" style={{ background: item.themeColor + '15', color: item.themeColor }}>
            {item.category}
          </span>
        </div>

        {/* Memory description */}
        <p className="memory-description" style={{ marginTop: 16 }}>{item.description}</p>

        {/* Memory quote */}
        <div className="memory-quote" style={{ marginTop: 16 }}>{item.memoryQuote}</div>
      </div>

      {/* Share button (free) */}
      <button className="btn-primary" style={{ marginTop: 20 }} onClick={handleShare}>
        친구에게 공유하기
      </button>

      {/* Retry button (AD) */}
      <button className="btn-secondary" style={{ marginTop: 10 }} onClick={onRetry}>
        다른 연도로 뽑기 <span className="ad-badge">AD</span>
      </button>
      <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-tertiary)', marginTop: 4 }}>
        광고 시청 후 다른 연도로 뽑을 수 있어요
      </p>

      {/* Collection button (AD) */}
      <button className="btn-secondary" style={{ marginTop: 10 }} onClick={onCollection}>
        내 컬렉션 보기 <span className="ad-badge">AD</span>
      </button>
      <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-tertiary)', marginTop: 4 }}>
        광고 시청 후 도감을 확인할 수 있어요
      </p>
    </main>
  );
};

export default ResultScreen;
