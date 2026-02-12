import React, { useState, useRef, useCallback } from 'react';
import { GachaMachineIcon } from './BrandIcons';

interface HomeScreenProps {
  streak: number;
  collectionCount: number;
  onSubmitBirthYear: (year: number) => void;
}

type Era = '80' | '90' | '00' | null;

const ERA_CONFIG: Record<string, { label: string; min: number; max: number; default: number }> = {
  '80': { label: '80년대생', min: 1975, max: 1989, default: 1985 },
  '90': { label: '90년대생', min: 1990, max: 1999, default: 1995 },
  '00': { label: '00년대생', min: 2000, max: 2005, default: 2000 },
};

const HomeScreen: React.FC<HomeScreenProps> = ({ streak, collectionCount, onSubmitBirthYear }) => {
  const [selectedEra, setSelectedEra] = useState<Era>(null);
  const [selectedYear, setSelectedYear] = useState<number>(1995);
  const [isDragging, setIsDragging] = useState(false);
  const [dragPos, setDragPos] = useState({ x: 0, y: 0 });
  const [slotActive, setSlotActive] = useState(false);

  const coinRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);
  const startPosRef = useRef({ x: 0, y: 0 });
  const coinOriginRef = useRef({ x: 0, y: 0 });

  const handleEraSelect = useCallback((era: Era) => {
    if (!era) return;
    setSelectedEra(era);
    setSelectedYear(ERA_CONFIG[era].default);
  }, []);

  const getClientPos = (e: React.TouchEvent | React.MouseEvent) => {
    if ('touches' in e && e.touches.length > 0) {
      return { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
    if ('clientX' in e) {
      return { x: e.clientX, y: e.clientY };
    }
    return { x: 0, y: 0 };
  };

  const isNearSlot = useCallback((x: number, y: number): boolean => {
    if (!slotRef.current) return false;
    const slotRect = slotRef.current.getBoundingClientRect();
    const slotCenterX = slotRect.left + slotRect.width / 2;
    const slotCenterY = slotRect.top + slotRect.height / 2;
    const distance = Math.sqrt(Math.pow(x - slotCenterX, 2) + Math.pow(y - slotCenterY, 2));
    return distance < 100;
  }, []);

  const handleDragStart = useCallback((e: React.TouchEvent<HTMLDivElement> | React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    const pos = getClientPos(e);
    if (!coinRef.current) return;
    const rect = coinRef.current.getBoundingClientRect();
    coinOriginRef.current = { x: rect.left, y: rect.top };
    startPosRef.current = pos;
    setDragPos({ x: rect.left, y: rect.top });
    setIsDragging(true);
  }, []);

  const handleDragMove = useCallback((e: React.TouchEvent<HTMLDivElement> | React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    e.preventDefault();
    const pos = getClientPos(e);
    const dx = pos.x - startPosRef.current.x;
    const dy = pos.y - startPosRef.current.y;
    const newX = coinOriginRef.current.x + dx;
    const newY = coinOriginRef.current.y + dy;
    setDragPos({ x: newX, y: newY });
    setSlotActive(isNearSlot(newX + 30, newY + 30));
  }, [isDragging, isNearSlot]);

  const handleDragEnd = useCallback((e: React.TouchEvent<HTMLDivElement> | React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const pos = 'changedTouches' in e
      ? { x: e.changedTouches[0].clientX, y: e.changedTouches[0].clientY }
      : getClientPos(e as React.MouseEvent);

    if (isNearSlot(pos.x, pos.y)) {
      onSubmitBirthYear(selectedYear);
    }

    setIsDragging(false);
    setSlotActive(false);
  }, [isDragging, isNearSlot, onSubmitBirthYear, selectedYear]);

  const eraConfig = selectedEra ? ERA_CONFIG[selectedEra] : null;

  return (
    <main
      className="pt-14 px-5 pb-8"
      onMouseMove={isDragging ? handleDragMove as any : undefined}
      onMouseUp={isDragging ? handleDragEnd as any : undefined}
      onTouchMove={isDragging ? handleDragMove as any : undefined}
      onTouchEnd={isDragging ? handleDragEnd as any : undefined}
      style={{ position: 'relative', zIndex: 1 }}
    >
      {/* Streak + Collection progress */}
      <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {streak > 0 && <span className="streak-chip">&#x1F525; 연속 {streak}일째</span>}
        <span style={{ fontSize: 13, color: 'var(--text-tertiary)' }}>{collectionCount}/30 수집</span>
      </div>

      {/* Progress bar */}
      <div className="progress-bar-container" style={{ marginTop: 8 }}>
        <div className="progress-bar-fill" style={{ width: `${(collectionCount / 30) * 100}%` }} />
      </div>

      {/* Title */}
      <h2 style={{ textAlign: 'center', fontSize: 22, fontWeight: 700, marginTop: 24, color: 'var(--text-primary)' }}>
        오늘의 추억,<br />뭐가 나올까?
      </h2>

      {/* Era buttons */}
      <div className="era-buttons" style={{ marginTop: 20 }}>
        {(['80', '90', '00'] as const).map((era) => (
          <button
            key={era}
            className={`era-btn ${selectedEra === era ? 'active' : ''}`}
            onClick={() => handleEraSelect(era)}
          >
            {ERA_CONFIG[era].label}
          </button>
        ))}
      </div>

      {/* Year slider */}
      {eraConfig && (
        <div style={{ marginTop: 16, textAlign: 'center' }}>
          <p style={{ fontSize: 28, fontWeight: 700, color: 'var(--primary)' }}>{selectedYear}년생</p>
          <input
            type="range"
            className="year-slider"
            min={eraConfig.min}
            max={eraConfig.max}
            value={selectedYear}
            onChange={(e) => setSelectedYear(Number(e.target.value))}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-tertiary)' }}>
            <span>{eraConfig.min}년</span>
            <span>{eraConfig.max}년</span>
          </div>
        </div>
      )}

      {/* Gacha machine */}
      <div className="gacha-machine-area" style={{ marginTop: 24 }}>
        {/* Wrapper matches SVG size exactly so % positioning works */}
        <div style={{ position: 'relative', display: 'inline-block', width: 240, height: 312 }}>
          <GachaMachineIcon size={240} />
          <div
            ref={slotRef}
            className={`coin-slot-target ${slotActive ? 'active' : ''}`}
            style={{ left: '74.5%', top: '61.5%', marginLeft: -32, marginTop: -32 }}
          >
            {!isDragging && selectedEra && (
              <span className="coin-slot-label">여기에!</span>
            )}
          </div>
        </div>
      </div>

      {/* 100won coin - draggable */}
      {selectedEra && (
        <div style={{ textAlign: 'center', marginTop: 20 }}>
          <div
            ref={coinRef}
            className="coin"
            onTouchStart={handleDragStart}
            onMouseDown={handleDragStart}
            style={
              isDragging
                ? {
                    position: 'fixed',
                    left: dragPos.x,
                    top: dragPos.y,
                    margin: 0,
                    zIndex: 100,
                  }
                : { margin: '0 auto' }
            }
          >
            100원
          </div>
          {!isDragging && (
            <p className="coin-hint">동전을 위의 투입구로 드래그하세요 &#x2197;</p>
          )}
        </div>
      )}
    </main>
  );
};

export default HomeScreen;
