'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import CountdownTimer from './CountdownTimer';
import ImageDisplay from './ImageDisplay';
import ResultDisplay from './ResultDisplay';

const GAME_IMAGES = [
  { id: 1, src: '/images/dog.jpg',       actualCount: 3, description: 'Chó' },
  { id: 2, src: '/images/cat.jpg',       actualCount: 2, description: 'Mèo' },
  { id: 3, src: '/images/bird.jpg',      actualCount: 5, description: 'Chim' },
  { id: 4, src: '/images/butterfly.jpg', actualCount: 4, description: 'Bướm' },
  { id: 5, src: '/images/fish.jpg',      actualCount: 4, description: 'Cá' },
  { id: 6, src: '/images/rabbits.jpg',   actualCount: 4, description: 'Thỏ' },
  { id: 7, src: '/images/elephants.jpg', actualCount: 2, description: 'Voi' },
];

const DIFFICULTY_SETTINGS = {
  easy:   { totalRounds: 3, timePerRound: 30 },
  normal: { totalRounds: 4, timePerRound: 20 },
  hard:   { totalRounds: 5, timePerRound: 10 },
};

const DIFFICULTY_COLORS = {
  easy:   { border: 'border-emerald-500/60', text: 'text-emerald-400', btn: 'from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600' },
  normal: { border: 'border-amber-500/60',   text: 'text-amber-400',   btn: 'from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600' },
  hard:   { border: 'border-red-500/60',     text: 'text-red-400',     btn: 'from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600' },
};

interface GameResult {
  round: number;
  playerCount: number | null;
  aiCount: number;
  actualCount: number;
  playerCorrect: boolean;
  aiCorrect: boolean;
}

function GameBackground() {
  return (
    <>
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(/images/forest-bg.jpg)' }} />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/50" />
      <span className="gm-paw text-3xl" style={{ top: '8%',  left: '3%',  animationDelay: '0s' }}>🐾</span>
      <span className="gm-paw text-3xl" style={{ top: '55%', right: '4%', animationDelay: '0.7s' }}>🐾</span>
      <span className="gm-paw text-2xl" style={{ top: '25%', right: '3%', animationDelay: '1.2s' }}>🐾</span>
      <span className="gm-paw text-2xl" style={{ top: '75%', left: '6%', animationDelay: '1.8s' }}>🐾</span>
      <span className="gm-paw text-xl"  style={{ top: '40%', left: '1%', animationDelay: '0.4s' }}>🐾</span>
      <span className="gm-paw text-xl"  style={{ top: '15%', right: '8%', animationDelay: '2.1s' }}>🐾</span>
    </>
  );
}

export default function GameContent({ difficulty = 'normal' }: { difficulty?: 'easy' | 'normal' | 'hard' }) {
  const settings = DIFFICULTY_SETTINGS[difficulty];
  const colors   = DIFFICULTY_COLORS[difficulty];

  const [gameState,    setGameState]    = useState<'playing' | 'result'>('playing');
  const [currentRound, setCurrentRound] = useState(1);
  const [currentImage, setCurrentImage] = useState(GAME_IMAGES[0]);
  const [playerInput,  setPlayerInput]  = useState('');
  const [timeLeft,     setTimeLeft]     = useState(settings.timePerRound);
  const [aiCount,      setAiCount]      = useState<number | null>(null);
  const [aiThinking,   setAiThinking]   = useState(false);
  const [gameResults,  setGameResults]  = useState<GameResult[]>([]);
  const [roundKey,     setRoundKey]     = useState(0);

  // pick image ref so simulateAI can read latest
  const [imageRef, setImageRef] = useState(GAME_IMAGES[0]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const img = GAME_IMAGES[Math.floor(Math.random() * GAME_IMAGES.length)];
    setCurrentImage(img);
    setImageRef(img);
    runAI(img.actualCount);
  }, []);

  // Auto-focus input on each new round
  useEffect(() => {
    const t = setTimeout(() => inputRef.current?.focus(), 100);
    return () => clearTimeout(t);
  }, [roundKey]);

  useEffect(() => {
    if (gameState !== 'playing') return;
    if (timeLeft <= 0) { handleSubmit(); return; }
    const t = setTimeout(() => setTimeLeft(t => t - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, gameState]);

  const runAI = async (actual: number) => {
    setAiThinking(true);
    setAiCount(null);
    await new Promise(r => setTimeout(r, 2000));
    const err = Math.random() < 0.2;
    setAiCount(err ? Math.max(1, actual + (Math.random() > 0.5 ? 1 : -1)) : actual);
    setAiThinking(false);
  };

  const handleSubmit = () => {
    const playerCount = playerInput ? parseInt(playerInput) : null;
    const result: GameResult = {
      round: currentRound,
      playerCount,
      aiCount: aiCount ?? 0,
      actualCount: currentImage.actualCount,
      playerCorrect: playerCount === currentImage.actualCount,
      aiCorrect: (aiCount ?? 0) === currentImage.actualCount,
    };
    const next = [...gameResults, result];
    setGameResults(next);

    if (currentRound >= settings.totalRounds) {
      setGameState('result');
    } else {
      const img = GAME_IMAGES[Math.floor(Math.random() * GAME_IMAGES.length)];
      setCurrentRound(r => r + 1);
      setPlayerInput('');
      setTimeLeft(settings.timePerRound);
      setRoundKey(k => k + 1);
      setCurrentImage(img);
      runAI(img.actualCount);
    }
  };

  const diffLabel = { easy: '🌿 Dễ', normal: '🏕️ Bình thường', hard: '🚀 Khó' }[difficulty];

  /* ── RESULT SCREEN ── */
  if (gameState === 'result') {
    const playerScore = gameResults.filter(r => r.playerCorrect).length;
    const aiScore     = gameResults.filter(r => r.aiCorrect).length;
    return (
      <div className="h-screen w-screen overflow-hidden relative">
        <GameBackground />
        {/* scrollable layer */}
        <div className="relative z-10 h-full overflow-y-auto">
          <div className="max-w-3xl mx-auto px-4 py-6">
            <Link href="/" className="inline-block mb-4 gm-pop-in">
              <button className="gm-glass text-gray-200 hover:text-white px-4 py-2 rounded-full text-sm font-semibold transition-all hover:bg-white/10">
                ← Quay lại
              </button>
            </Link>
            <ResultDisplay
              gameResults={gameResults}
              playerScore={playerScore}
              aiScore={aiScore}
              totalRounds={settings.totalRounds}
            />
            <Link href="/" className="block mt-6 mb-8 gm-pop-in">
              <button className={`w-full bg-gradient-to-r ${colors.btn} text-white font-bold py-3 rounded-2xl text-base shadow-xl transition-all hover:scale-[1.02]`}>
                🔄 Chơi lại
              </button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  /* ── PLAYING SCREEN ── */
  return (
    <div className="h-screen w-screen overflow-hidden relative flex flex-col">
      <GameBackground />

      <div className="relative z-10 flex flex-col h-full px-3 py-3 gap-2" style={{ maxWidth: '1280px', margin: '0 auto', width: '100%' }}>

        {/* Header — fixed height */}
        <div className="flex justify-between items-center flex-shrink-0 gm-pop-in">
          <div>
            <h1 className="gm-shimmer-text font-bold drop-shadow-lg" style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.6rem)' }}>
              🎮 Đếm Con Vật Cùng AI
            </h1>
            <div className="flex items-center gap-2 mt-0.5">
              <span className={`text-xs font-semibold ${colors.text}`}>{diffLabel}</span>
              <span className="text-gray-400 text-xs">•</span>
              <span className="text-gray-300 text-xs">Vòng {currentRound} / {settings.totalRounds}</span>
              <div className="flex gap-1">
                {Array.from({ length: settings.totalRounds }).map((_, i) => (
                  <div key={i} className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i < currentRound - 1 ? 'bg-green-400' : i === currentRound - 1 ? 'bg-white scale-125' : 'bg-white/25'
                  }`} />
                ))}
              </div>
            </div>
          </div>
          <Link href="/">
            <button className="gm-glass text-gray-200 hover:text-white px-3 py-1.5 rounded-full text-sm font-semibold transition-all hover:bg-white/10">
              Thoát
            </button>
          </Link>
        </div>

        {/* Main 3-col grid — takes remaining height */}
        <div key={roundKey} className="grid grid-cols-3 gap-3 flex-1 min-h-0 gm-pop-in">

          {/* AI column */}
          <div className={`gm-glass rounded-2xl flex flex-col border ${colors.border} overflow-hidden`}>
            <div className="flex items-center gap-2 px-4 pt-3 pb-2 flex-shrink-0">
              <span className="text-xl">🤖</span>
              <h2 className={`font-bold ${colors.text}`} style={{ fontSize: 'clamp(0.85rem, 1.8vw, 1rem)' }}>AI</h2>
            </div>
            <div className="flex-1 flex flex-col justify-center items-center bg-black/25 mx-3 mb-3 rounded-xl border border-white/10 p-3">
              {aiThinking ? (
                <div className="text-center">
                  <div className="animate-spin w-8 h-8 border-4 border-t-transparent border-blue-400/50 rounded-full mx-auto mb-2" />
                  <div className="flex gap-1 justify-center mb-1">
                    {[0,1,2].map(i => (
                      <div key={i} className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: `${i*0.15}s` }} />
                    ))}
                  </div>
                  <p className="text-xs text-gray-400">Đang phân tích...</p>
                </div>
              ) : aiCount !== null ? (
                <div className="text-center gm-bounce-in">
                  <p className={`font-bold ${colors.text}`} style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>{aiCount}</p>
                  <p className="text-xs text-gray-400">con vật</p>
                </div>
              ) : (
                <p className="text-gray-500 text-xs">Chờ hình ảnh...</p>
              )}
            </div>
            <p className="text-center text-xs text-gray-500 pb-2">Nhận diện bằng AI</p>
          </div>

          {/* Center column: timer + image */}
          <div className="flex flex-col gap-2 min-h-0">
            <div className="flex-shrink-0">
              <CountdownTimer timeLeft={timeLeft} totalTime={settings.timePerRound} />
            </div>
            <div className="flex-1 min-h-0">
              <ImageDisplay src={currentImage.src} alt={currentImage.description} />
            </div>
          </div>

          {/* Player column */}
          <div className="gm-glass rounded-2xl flex flex-col border border-green-500/60 overflow-hidden">
            <div className="flex items-center gap-2 px-4 pt-3 pb-2 flex-shrink-0">
              <span className="text-xl">👤</span>
              <h2 className="font-bold text-green-400" style={{ fontSize: 'clamp(0.85rem, 1.8vw, 1rem)' }}>Bạn</h2>
            </div>
            <div className="flex-1 flex flex-col justify-center gap-3 px-3 pb-3">
              <div className="rounded-xl bg-black/30 p-3 border border-white/10">
                <p className="text-xs text-gray-400 mb-2 text-center">Bạn đếm được bao nhiêu con?</p>
                <Input
                  ref={inputRef}
                  type="number"
                  min="0"
                  max="100"
                  value={playerInput}
                  onChange={e => setPlayerInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && playerInput && handleSubmit()}
                  placeholder="0"
                  className="bg-black/40 border-green-500/40 text-white text-center font-bold rounded-xl focus:border-green-400 focus:ring-green-400/30 placeholder:text-gray-600"
                  style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', height: 'clamp(3rem, 8vh, 5rem)' }}
                />
              </div>
              <button
                onClick={handleSubmit}
                disabled={!playerInput}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white font-bold rounded-xl shadow-lg transition-all hover:scale-[1.02] active:scale-95"
                style={{ fontSize: 'clamp(0.85rem, 1.8vw, 1rem)', padding: 'clamp(0.5rem, 1.5vh, 0.85rem)' }}
              >
                ✅ Xác nhận
              </button>
              <p className="text-xs text-gray-500 text-center">Hoặc nhấn Enter</p>
            </div>
          </div>
        </div>

        {/* History bar — only shows when there are results, fixed height */}
        {gameResults.length > 0 && (
          <div className="gm-glass rounded-xl px-3 py-2 border border-white/10 flex-shrink-0 gm-slide-in">
            <div className="flex gap-2 flex-wrap">
              <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider self-center">Trước:</span>
              {gameResults.map((r, i) => (
                <div key={i} className={`flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs font-semibold border ${
                  r.playerCorrect ? 'bg-green-900/40 border-green-500/50 text-green-300' : 'bg-red-900/40 border-red-500/50 text-red-300'
                }`}>
                  <span>V{r.round}</span>
                  <span className="text-white/40">|</span>
                  <span>Bạn:{r.playerCount ?? '-'}</span>
                  <span className="text-white/40">|</span>
                  <span>AI:{r.aiCount}</span>
                  <span className="text-yellow-300 ml-0.5">✓{r.actualCount}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
