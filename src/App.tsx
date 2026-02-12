import React, { useState, useCallback, useEffect } from 'react';
import { Screen, GachaResult } from './types';
import { getItemForBirthYear } from './utils/gacha-engine';
import { saveTodayRecord, getTodayRecord, getStreak, getCollection } from './utils/storage';
import { useInterstitialAd } from './hooks/useInterstitialAd';
import { DeviceViewport } from './components/DeviceViewport';
import HomeScreen from './components/HomeScreen';
import RevealScreen from './components/RevealScreen';
import ResultScreen from './components/ResultScreen';
import CollectionScreen from './components/CollectionScreen';
import { CapsuleIcon } from './components/BrandIcons';

const AD_GROUP_ID = 'ait.v2.live.007845c33f694933';

const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>('home');
  const [result, setResult] = useState<GachaResult | null>(null);
  const [streak, setStreak] = useState(0);
  const [collectionCount, setCollectionCount] = useState(0);
  const [discoveredItems, setDiscoveredItems] = useState<number[]>([]);
  const [isReady, setIsReady] = useState(false);

  const { loading: adLoading, showAd } = useInterstitialAd(AD_GROUP_ID);

  useEffect(() => {
    const init = async () => {
      const streakData = await getStreak();
      setStreak(streakData.currentStreak);
      const collection = await getCollection();
      setCollectionCount(collection.discovered.length);
      setDiscoveredItems(collection.discovered);

      const todayRecord = await getTodayRecord();
      if (todayRecord) {
        const gachaResult = getItemForBirthYear(todayRecord.birthYear);
        setResult(gachaResult);
        setScreen('result');
      }
      setIsReady(true);
    };
    init();
  }, []);

  const handleSubmitBirthYear = useCallback(async (birthYear: number) => {
    const gachaResult = getItemForBirthYear(birthYear);
    setResult(gachaResult);
    setScreen('reveal');
    await saveTodayRecord(birthYear, gachaResult.item.id);
    const streakData = await getStreak();
    setStreak(streakData.currentStreak);
    const collection = await getCollection();
    setCollectionCount(collection.discovered.length);
    setDiscoveredItems(collection.discovered);
  }, []);

  const handleRevealComplete = useCallback(() => setScreen('result'), []);

  const handleRetry = useCallback(() => {
    showAd({ onDismiss: () => { setResult(null); setScreen('home'); } });
  }, [showAd]);

  const handleCollection = useCallback(() => {
    showAd({
      onDismiss: async () => {
        const collection = await getCollection();
        setDiscoveredItems(collection.discovered);
        setScreen('collection');
      },
    });
  }, [showAd]);

  const handleBackFromCollection = useCallback(() => setScreen('result'), []);

  if (!isReady) {
    return (
      <>
        <DeviceViewport />
        <div className="app">
          <div className="loading-screen">
            <div className="loading-capsule">
              <CapsuleIcon size={60} color="var(--primary)" />
            </div>
            <p className="loading-text">캡슐을 준비하고 있어요...</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <DeviceViewport />
      <div className="app">
        {/* Floating capsules background */}
        <div className="capsules-bg">
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className="floating-capsule"
              style={{
                left: `${(i * 23 + 5) % 100}%`,
                top: `${(i * 17 + 10) % 100}%`,
                width: `${12 + (i % 4) * 5}px`,
                height: `${12 + (i % 4) * 5}px`,
                background: ['#FFB6C1', '#9ACD32', '#4169E1', '#FFD700', '#40E0D0', '#DA70D6', '#FF8C00', '#98FB98', '#CD5C5C', '#6495ED'][i],
                '--delay': `${i * 0.7}s`,
                '--duration': `${4 + (i % 3) * 2}s`,
                '--max-opacity': '0.2',
              } as React.CSSProperties}
            />
          ))}
        </div>

        {/* Header */}
        <header className="app-header">
          <h1 className="app-title">추억 뽑기</h1>
        </header>

        {screen === 'home' && (
          <HomeScreen
            streak={streak}
            collectionCount={collectionCount}
            onSubmitBirthYear={handleSubmitBirthYear}
          />
        )}
        {screen === 'reveal' && result && (
          <RevealScreen
            birthYear={result.birthYear}
            itemName={result.item.name}
            itemColor={result.item.themeColor}
            onRevealComplete={handleRevealComplete}
          />
        )}
        {screen === 'result' && result && (
          <ResultScreen
            result={result}
            onRetry={handleRetry}
            onCollection={handleCollection}
            adLoading={adLoading}
          />
        )}
        {screen === 'collection' && (
          <CollectionScreen
            discovered={discoveredItems}
            onBack={handleBackFromCollection}
          />
        )}
      </div>
    </>
  );
};

export default App;
