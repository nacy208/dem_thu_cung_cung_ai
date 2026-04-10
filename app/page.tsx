'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

type Screen = 'intro' | 'tutorial' | 'select';

// ── Shared background ────────────────────────────────────────────────────────
function Background() {
  return (
    <>
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(/images/forest-bg.jpg)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/55" />
      {/* Floating paw prints */}
      <span className="g-paw text-3xl" style={{ top: '8%',  left: '4%',  animationDelay: '0s' }}>🐾</span>
      <span className="g-paw text-3xl" style={{ top: '58%', right: '5%', animationDelay: '0.6s' }}>🐾</span>
      <span className="g-paw text-2xl" style={{ top: '22%', right: '4%', animationDelay: '1.1s' }}>🐾</span>
      <span className="g-paw text-2xl" style={{ top: '74%', left: '8%', animationDelay: '1.7s' }}>🐾</span>
      <span className="g-paw text-xl"  style={{ top: '40%', left: '2%', animationDelay: '0.3s' }}>🐾</span>
      <span className="g-paw text-xl"  style={{ top: '86%', right: '10%', animationDelay: '2s' }}>🐾</span>
    </>
  );
}

// ── Screen 1: Intro ──────────────────────────────────────────────────────────
function IntroScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="relative z-10 h-full flex flex-col items-center justify-center px-6 gap-6">
      {/* Emoji row */}
      <div className="flex gap-3 sm:gap-5">
        {['🐶','🐱','🐦','🦋','🐟'].map((e, i) => (
          <span
            key={i}
            className="g-float-anim drop-shadow-lg select-none"
            style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.8rem)', animationDelay: `${i * 0.3}s` }}
          >
            {e}
          </span>
        ))}
      </div>

      {/* Title */}
      <h1
        className="g-shimmer-text font-black text-center leading-tight g-pop-in drop-shadow-2xl"
        style={{ fontSize: 'clamp(2.2rem, 6.5vw, 5rem)', animationDelay: '0.15s' }}
      >
        ĐẾM CON VẬT<br />CÙNG AI
      </h1>

      {/* Caption */}
      <p
        className="g-fade-up text-white/90 font-semibold text-center max-w-xl leading-relaxed"
        style={{ fontSize: 'clamp(0.95rem, 2.2vw, 1.3rem)', animationDelay: '0.3s' }}
      >
        Mắt bạn có nhanh hơn trí tuệ nhân tạo không?<br />
        Thách đấu AI — đếm thật nhanh, thật chính xác!
      </p>

      {/* CTA */}
      <div className="g-fade-up" style={{ animationDelay: '0.45s' }}>
        <button
          onClick={onStart}
          className="g-pulse-ring inline-flex items-center gap-3 bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 hover:from-pink-600 hover:via-orange-500 hover:to-yellow-500 text-white font-black rounded-full shadow-2xl transition-all duration-200 hover:scale-105 active:scale-95"
          style={{ fontSize: 'clamp(1rem, 2.2vw, 1.2rem)', padding: 'clamp(0.7rem, 1.8vw, 1rem) clamp(2rem, 5vw, 3.5rem)' }}
        >
          <span>🎮</span><span>Bắt Đầu</span><span>→</span>
        </button>
      </div>

      {/* Mascot icons */}
      <div className="g-fade-up flex gap-6 sm:gap-10" style={{ animationDelay: '0.6s' }}>
        {['/images/icon-bird.png', '/images/icon-monkey.png', '/images/icon-robot-lion.png'].map((src, i) => (
          <img
            key={i}
            src={src}
            alt=""
            className="g-float-anim object-contain drop-shadow-xl"
            style={{
              width: 'clamp(2.8rem, 6vw, 4.5rem)',
              height: 'clamp(2.8rem, 6vw, 4.5rem)',
              animationDelay: `${i * 0.4}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

// ── Screen 2: Tutorial ───────────────────────────────────────────────────────
const STEPS = [
  { icon: '🎯', color: 'from-blue-500 to-cyan-500',    title: 'Chọn Mức Độ',   desc: 'Easy, Normal hoặc Hard — tuỳ khả năng của bạn.' },
  { icon: '🖼️', color: 'from-purple-500 to-pink-500',  title: 'Quan Sát Hình', desc: 'Ảnh xuất hiện — đếm nhanh tất cả con vật trong đó.' },
  { icon: '⌨️', color: 'from-orange-500 to-yellow-400',title: 'Nhập Kết Quả',  desc: 'Gõ số con vật bạn đếm được trước khi hết giờ.' },
  { icon: '🤖', color: 'from-green-500 to-emerald-400', title: 'So Sánh AI',    desc: 'AI cũng đang đếm — xem ai chính xác hơn!' },
];

function TutorialScreen({ onContinue }: { onContinue: () => void }) {
  const [secs, setSecs] = useState(6);

  useEffect(() => {
    if (secs <= 0) { onContinue(); return; }
    const t = setTimeout(() => setSecs(s => s - 1), 1000);
    return () => clearTimeout(t);
  }, [secs, onContinue]);

  return (
    <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 sm:px-8 gap-4">
      {/* Heading */}
      <div className="text-center g-pop-in">
        <h2 className="font-black text-white drop-shadow-lg" style={{ fontSize: 'clamp(1.6rem, 4.5vw, 2.6rem)' }}>
          📖 Cách Chơi
        </h2>
        <p className="text-white/60 mt-0.5" style={{ fontSize: 'clamp(0.8rem, 1.8vw, 0.95rem)' }}>
          4 bước đơn giản để bắt đầu
        </p>
      </div>

      {/* Steps */}
      <div className="w-full max-w-3xl grid grid-cols-1 sm:grid-cols-2 gap-3">
        {STEPS.map((step, i) => (
          <div
            key={i}
            className="g-glass g-pop-in rounded-2xl p-4 flex gap-3 items-start"
            style={{ animationDelay: `${0.08 + i * 0.1}s` }}
          >
            <div className={`flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center text-xl shadow-md`}>
              {step.icon}
            </div>
            <div>
              <p className="text-xs font-bold text-white/35 uppercase tracking-widest mb-0.5">Bước {i + 1}</p>
              <p className="font-bold text-white" style={{ fontSize: 'clamp(0.88rem, 1.8vw, 1rem)' }}>{step.title}</p>
              <p className="text-white/60 mt-0.5" style={{ fontSize: 'clamp(0.75rem, 1.5vw, 0.85rem)' }}>{step.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Tip */}
      <div
        className="g-glass g-fade-up w-full max-w-3xl rounded-2xl px-5 py-3 border border-yellow-400/30"
        style={{ animationDelay: '0.5s' }}
      >
        <p className="text-yellow-300 font-semibold text-center" style={{ fontSize: 'clamp(0.8rem, 1.8vw, 0.95rem)' }}>
          💡 AI có thể mắc lỗi 20% — tập trung và bạn hoàn toàn có thể thắng!
        </p>
      </div>

      {/* Continue + countdown */}
      <div className="g-fade-up flex flex-col items-center gap-2" style={{ animationDelay: '0.6s' }}>
        <button
          onClick={onContinue}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-black rounded-full shadow-xl transition-all hover:scale-105 active:scale-95"
          style={{ fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', padding: 'clamp(0.6rem, 1.4vw, 0.8rem) clamp(1.8rem, 4vw, 2.8rem)' }}
        >
          Tiếp Tục →
        </button>
        <div className="flex items-center gap-2 text-white/45 text-sm">
          <span>Tự động sau</span>
          <span className="text-white font-bold w-4 text-center">{secs}</span>
          <span>giây</span>
        </div>
        <div className="w-40 h-1.5 bg-white/15 rounded-full overflow-hidden">
          <div className="g-countdown-bar h-full bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full" />
        </div>
      </div>
    </div>
  );
}

// ── Screen 3: Select Difficulty ──────────────────────────────────────────────
const DIFFICULTIES = [
  {
    key: 'easy', label: 'Easy', emoji: '🌿', sub: 'Hoàn hảo cho người mới',
    icon: '/images/icon-bird.png',
    stats: ['⏱ 30 giây / vòng', '🔄 3 vòng', '🤖 AI tốc độ chậm'],
    grad: 'from-emerald-300 via-emerald-200 to-teal-200',
    btn: 'from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600',
    tc: 'text-emerald-900', sc: 'text-emerald-800', stc: 'text-emerald-700',
    clip: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
  },
  {
    key: 'normal', label: 'Normal', emoji: '🏕️', sub: 'Mức độ vừa phải',
    icon: '/images/icon-monkey.png',
    stats: ['⏱ 20 giây / vòng', '🔄 4 vòng', '🤖 AI tốc độ bình thường'],
    grad: 'from-amber-300 via-yellow-200 to-orange-200',
    btn: 'from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600',
    tc: 'text-amber-900', sc: 'text-amber-800', stc: 'text-amber-700',
    clip: 'polygon(0% 40%, 50% 0%, 100% 40%, 100% 100%, 0% 100%)',
    featured: true,
  },
  {
    key: 'hard', label: 'Hard', emoji: '🚀', sub: 'Dành cho chuyên gia',
    icon: '/images/icon-robot-lion.png',
    stats: ['⏱ 10 giây / vòng', '🔄 5 vòng', '🤖 AI tốc độ nhanh'],
    grad: 'from-red-400 via-orange-300 to-yellow-200',
    btn: 'from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700',
    tc: 'text-red-900', sc: 'text-red-800', stc: 'text-red-700',
    clip: 'polygon(50% 0%, 100% 35%, 85% 100%, 50% 85%, 15% 100%, 0% 35%)',
  },
] as const;

function SelectScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 sm:px-8 gap-5">
      {/* Back */}
      <button
        onClick={onBack}
        className="absolute top-4 left-4 text-white/55 hover:text-white text-sm font-semibold transition-colors flex items-center gap-1 z-20"
      >
        ← Quay lại
      </button>

      {/* Heading */}
      <div className="text-center g-pop-in">
        <h2 className="font-black text-white drop-shadow-lg" style={{ fontSize: 'clamp(1.6rem, 4.5vw, 2.6rem)' }}>
          ⚔️ Chọn Mức Độ
        </h2>
        <p className="text-white/60 mt-0.5" style={{ fontSize: 'clamp(0.8rem, 1.8vw, 0.95rem)' }}>
          Bạn tự tin đến đâu?
        </p>
      </div>

      {/* Cards */}
      <div className="w-full max-w-4xl grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6">
        {DIFFICULTIES.map((d, i) => (
          <Link
            key={d.key}
            href={`/game?difficulty=${d.key}`}
            className={`group g-pop-in ${d.featured ? 'sm:scale-[1.04]' : ''}`}
            style={{ animationDelay: `${0.08 + i * 0.1}s` }}
          >
            <div className="relative rounded-3xl shadow-2xl transition-all duration-300 group-hover:scale-[1.04] overflow-hidden"
              style={{ height: 'clamp(240px, 32vw, 320px)' }}>
              <div className={`absolute inset-0 bg-gradient-to-br ${d.grad}`} style={{ clipPath: d.clip }} />
              <div className="relative h-full flex flex-col items-center justify-center p-4 text-center">
                {d.featured && (
                  <span className="absolute top-2 right-2 bg-amber-500 text-white text-xs font-black px-2 py-0.5 rounded-full shadow">
                    PHỔ BIẾN
                  </span>
                )}
                <img
                  src={d.icon} alt={d.label}
                  className="object-contain drop-shadow-lg mb-2 group-hover:scale-110 transition-transform duration-300"
                  style={{ width: 'clamp(3rem, 7vw, 5rem)', height: 'clamp(3rem, 7vw, 5rem)' }}
                />
                <h3 className={`font-black ${d.tc} mb-0.5`} style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)' }}>
                  {d.emoji} {d.label}
                </h3>
                <p className={`text-xs font-semibold ${d.sc} mb-2`}>{d.sub}</p>
                <ul className={`text-xs ${d.stc} space-y-0.5 mb-3`}>
                  {d.stats.map((s, j) => <li key={j}>{s}</li>)}
                </ul>
                <button className={`w-full bg-gradient-to-r ${d.btn} text-white font-bold py-1.5 px-3 rounded-full shadow-lg transition-all group-hover:shadow-xl text-sm`}>
                  Chơi Ngay
                </button>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

// ── Root ─────────────────────────────────────────────────────────────────────
export default function Home() {
  const [screen, setScreen] = useState<Screen | null>(null);

  useEffect(() => { setScreen('intro'); }, []);

  return (
    <main className="h-screen w-screen overflow-hidden relative">
      <Background />
      {screen === 'intro'    && <IntroScreen    onStart={()    => setScreen('tutorial')} />}
      {screen === 'tutorial' && <TutorialScreen onContinue={()=> setScreen('select')}   />}
      {screen === 'select'   && <SelectScreen   onBack={()     => setScreen('tutorial')} />}
    </main>
  );
}
