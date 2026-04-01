'use client';

import { useState } from 'react';
import SetupScreen   from '../components/SetupScreen';
import GameScreen    from '../components/GameScreen';
import ResultsScreen from '../components/ResultsScreen';

// screens: 'setup' | 'game' | 'results'
export default function Home() {
  const [screen, setScreen] = useState('setup');
  const [config, setConfig] = useState(null);
  const [result, setResult] = useState(null);

  function handleStart(cfg) {
    setConfig(cfg);
    setScreen('game');
  }

  function handleGameOver(res) {
    setResult(res);
    setScreen('results');
  }

  function handlePlayAgain() {
    setResult(null);
    setScreen('setup');
  }

  return (
    <>
      {screen === 'setup'   && <SetupScreen onStart={handleStart} />}
      {screen === 'game'    && <GameScreen config={config} onGameOver={handleGameOver} />}
      {screen === 'results' && <ResultsScreen result={result} onPlayAgain={handlePlayAgain} />}
    </>
  );
}
