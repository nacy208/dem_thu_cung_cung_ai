'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import GameContent from '@/components/game/GameContent';

function GamePageContent() {
  const searchParams = useSearchParams();
  const difficulty = (searchParams.get('difficulty') || 'normal') as any;

  return <GameContent difficulty={difficulty} />;
}

export default function GamePage() {
  return (
    <Suspense fallback={<div className="w-full h-screen bg-slate-900 flex items-center justify-center text-white">Đang tải...</div>}>
      <GamePageContent />
    </Suspense>
  );
}
