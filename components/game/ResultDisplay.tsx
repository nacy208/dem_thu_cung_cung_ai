'use client';

interface GameResult {
  round: number;
  imageId: number;
  playerCount: number | null;
  aiCount: number;
  actualCount: number;
  playerCorrect: boolean;
  aiCorrect: boolean;
}

export default function ResultDisplay({
  gameResults,
  playerScore,
  aiScore,
  totalRounds,
}: {
  gameResults: GameResult[];
  playerScore: number;
  aiScore: number;
  totalRounds: number;
}) {
  const playerWins = playerScore > aiScore;
  const isDrawn = playerScore === aiScore;

  return (
    <div className="glass-card rounded-2xl p-8 border border-white/10 shadow-2xl pop-in"
      style={{ background: 'rgba(15,23,42,0.8)', backdropFilter: 'blur(16px)' }}>

      <h2 className="text-4xl font-bold text-center mb-2 shimmer-text drop-shadow-lg">
        🏆 Kết Quả Cuối Cùng
      </h2>
      <p className="text-center text-gray-400 text-sm mb-8">
        {totalRounds} vòng đã hoàn thành
      </p>

      {/* Score cards */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        <div className={`rounded-2xl p-6 border-2 text-center transition-all ${
          playerWins ? 'bg-green-900/40 border-green-400 shadow-lg shadow-green-500/30' :
          isDrawn ? 'bg-yellow-900/40 border-yellow-400 shadow-lg shadow-yellow-500/30' :
          'bg-red-900/30 border-red-500/50'
        }`}>
          <p className="text-gray-300 text-sm mb-1">👤 Điểm của bạn</p>
          <p className="text-6xl font-bold text-white mb-1">{playerScore}</p>
          <p className="text-sm text-gray-400">/ {totalRounds} đúng</p>
          {playerWins && <p className="text-green-400 font-bold mt-2 text-sm animate-pulse">🎉 Người chiến thắng!</p>}
        </div>

        <div className={`rounded-2xl p-6 border-2 text-center transition-all ${
          aiScore > playerScore ? 'bg-blue-900/40 border-blue-400 shadow-lg shadow-blue-500/30' :
          isDrawn ? 'bg-yellow-900/40 border-yellow-400 shadow-lg shadow-yellow-500/30' :
          'bg-slate-800/50 border-slate-600/50'
        }`}>
          <p className="text-gray-300 text-sm mb-1">🤖 Điểm của AI</p>
          <p className="text-6xl font-bold text-white mb-1">{aiScore}</p>
          <p className="text-sm text-gray-400">/ {totalRounds} đúng</p>
          {aiScore > playerScore && <p className="text-blue-400 font-bold mt-2 text-sm animate-pulse">🤖 AI thắng!</p>}
        </div>
      </div>

      {/* Winner banner */}
      <div className={`text-center py-5 rounded-2xl mb-8 border ${
        playerWins ? 'bg-green-900/30 border-green-500/50' :
        aiScore > playerScore ? 'bg-blue-900/30 border-blue-500/50' :
        'bg-yellow-900/30 border-yellow-500/50'
      }`}>
        {playerWins ? (
          <p className="text-2xl font-bold text-green-300">🎉 Bạn thắng! Chúc mừng!</p>
        ) : aiScore > playerScore ? (
          <p className="text-2xl font-bold text-blue-300">🤖 AI thắng lần này! Thử lại nhé!</p>
        ) : (
          <p className="text-2xl font-bold text-yellow-300">🤝 Hòa! Bạn và AI ngang tài!</p>
        )}
      </div>

      {/* Round details */}
      <div>
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <span>📊</span> Chi tiết từng vòng
        </h3>
        <div className="space-y-3">
          {gameResults.map((result, index) => (
            <div key={`round-${index}`} className="rounded-xl p-4 border border-white/10 bg-black/20">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-white text-sm">Vòng {result.round}</h4>
                <span className="text-xs text-yellow-300 bg-yellow-900/30 px-2 py-1 rounded-full border border-yellow-500/30">
                  Đáp án: {result.actualCount} con
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className={`p-3 rounded-xl border ${result.playerCorrect ? 'bg-green-900/30 border-green-500/50' : 'bg-red-900/30 border-red-500/50'}`}>
                  <p className="text-xs text-gray-400 mb-1">👤 Bạn</p>
                  <p className="text-xl font-bold text-white">{result.playerCount ?? '-'}</p>
                  <p className={`text-xs mt-1 font-semibold ${result.playerCorrect ? 'text-green-400' : 'text-red-400'}`}>
                    {result.playerCorrect ? '✓ Đúng!' : result.playerCount !== null ? '✗ Sai' : '— Bỏ qua'}
                  </p>
                </div>
                <div className={`p-3 rounded-xl border ${result.aiCorrect ? 'bg-green-900/30 border-green-500/50' : 'bg-red-900/30 border-red-500/50'}`}>
                  <p className="text-xs text-gray-400 mb-1">🤖 AI</p>
                  <p className="text-xl font-bold text-white">{result.aiCount}</p>
                  <p className={`text-xs mt-1 font-semibold ${result.aiCorrect ? 'text-green-400' : 'text-red-400'}`}>
                    {result.aiCorrect ? '✓ Đúng!' : '✗ Sai'}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
