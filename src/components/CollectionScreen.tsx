import React from 'react';
import { nostalgiaItems } from '../data/nostalgia-items';
import { CapsuleIcon } from './BrandIcons';

interface CollectionScreenProps {
  discovered: number[];
  onBack: () => void;
}

const CollectionScreen: React.FC<CollectionScreenProps> = ({ discovered, onBack }) => {
  return (
    <main className="pt-14 px-5 pb-8 fade-in" style={{ position: 'relative', zIndex: 1 }}>
      {/* Title + back as text button */}
      <div style={{ textAlign: 'center', marginTop: 12 }}>
        <h2 style={{ fontWeight: 700, fontSize: 18 }}>추억 도감</h2>
      </div>

      {/* Progress */}
      <p style={{ textAlign: 'center', marginTop: 12, fontSize: 15, color: 'var(--text-secondary)' }}>
        {discovered.length}/30 수집 완료
      </p>
      <div className="progress-bar-container" style={{ marginTop: 8 }}>
        <div className="progress-bar-fill" style={{ width: `${(discovered.length / 30) * 100}%` }} />
      </div>

      {/* 5x6 Grid */}
      <div className="collection-grid" style={{ marginTop: 20 }}>
        {nostalgiaItems.map((item) => {
          const isDiscovered = discovered.includes(item.id);
          return (
            <div
              key={item.id}
              className={`collection-item ${isDiscovered ? 'discovered' : 'undiscovered'}`}
              style={isDiscovered ? { borderColor: item.themeColor + '40' } : {}}
            >
              {isDiscovered ? (
                <>
                  <div
                    className="collection-item-icon"
                    style={{
                      background: item.themeColor + '20',
                      borderRadius: 8,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      overflow: 'hidden',
                    }}
                  >
                    <img
                      src={`/items/${item.id}.png`}
                      alt={item.name}
                      style={{ width: 28, height: 28, objectFit: 'contain' }}
                      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                    />
                  </div>
                  <span className="collection-item-name">{item.name}</span>
                </>
              ) : (
                <span className="collection-item-question">?</span>
              )}
            </div>
          );
        })}
      </div>

      {/* Text button to go back (not arrow icon — to avoid duplicating toss nav) */}
      <button
        onClick={onBack}
        className="btn-secondary"
        style={{ marginTop: 20 }}
      >
        결과로 돌아가기
      </button>
    </main>
  );
};

export default CollectionScreen;
