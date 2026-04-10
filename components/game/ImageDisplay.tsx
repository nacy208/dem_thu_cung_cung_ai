'use client';

export default function ImageDisplay({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="gm-glass rounded-2xl border border-white/10 h-full flex flex-col overflow-hidden">
      <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider text-center px-3 pt-2 pb-1 flex-shrink-0">
        🔍 Đếm con vật trong hình
      </p>
      <div className="flex-1 relative overflow-hidden rounded-b-2xl">
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.45) 100%)'
        }} />
      </div>
    </div>
  );
}
