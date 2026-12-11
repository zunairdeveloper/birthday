import { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { MEDIA, getImageAt } from '../utils/media';

export function Section7CursorReveal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number; visible: boolean }>({
    x: 0,
    y: 0,
    visible: false,
  });
  const [revealedAll, setRevealedAll] = useState(false);

  const revealImg = getImageAt(MEDIA.heroReveal, 1, '/images/hero-reveal/2.jpg');

  const paintCreamOverlay = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';

    // Fill warm editorial cream canvas
    ctx.fillStyle = '#FAF7F2';
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Subtle editorial border inside canvas
    ctx.strokeStyle = 'rgba(201, 164, 92, 0.32)';
    ctx.lineWidth = 1;
    ctx.strokeRect(20, 20, rect.width - 40, rect.height - 40);

    // Subheading: "Wishing you the best day"
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const isSmall = rect.width < 540;
    const titleSize = Math.round(Math.min(86, Math.max(32, rect.width * 0.105)));

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.fillStyle = '#8E6A2C';
    ctx.font = `500 ${isSmall ? 11 : 14}px "Inter", sans-serif`;
    ctx.fillText('WISHING YOU THE BEST DAY', centerX, centerY - (isSmall ? 40 : 66));

    // Huge serif "Happy Birthday"
    ctx.fillStyle = '#1C1C1C';
    ctx.font = `italic 600 ${titleSize}px "Playfair Display", Georgia, serif`;
    ctx.fillText('Happy Birthday', centerX, centerY + 4, rect.width - 56);

    // Subtle prompt hint
    ctx.fillStyle = 'rgba(74, 64, 54, 0.65)';
    ctx.font = `400 ${isSmall ? 10 : 13}px "Inter", sans-serif`;
    ctx.fillText(
      isSmall ? 'Drag your finger to reveal' : 'Move your cursor or drag your finger across the canvas to reveal',
      centerX,
      centerY + (isSmall ? 46 : 76),
      rect.width - 56
    );

    setRevealedAll(false);
  }, []);

  useEffect(() => {
    let mounted = true;
    const init = () => {
      if (mounted) paintCreamOverlay();
    };
    void document.fonts.ready.then(init);
    window.addEventListener('resize', init);
    return () => {
      mounted = false;
      window.removeEventListener('resize', init);
    };
  }, [paintCreamOverlay]);

  const eraseAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || revealedAll) return;

    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    setCursorPos({ x, y, visible: true });

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'destination-out';

    const radius = rect.width < 540 ? 44 : 62;
    const prev = lastPosRef.current ?? { x, y };
    const dist = Math.hypot(x - prev.x, y - prev.y);
    const steps = Math.max(1, Math.ceil(dist / 10));

    for (let i = 0; i <= steps; i++) {
      const ix = prev.x + ((x - prev.x) * i) / steps;
      const iy = prev.y + ((y - prev.y) * i) / steps;
      const grad = ctx.createRadialGradient(ix, iy, radius * 0.25, ix, iy, radius);
      grad.addColorStop(0, 'rgba(0,0,0,1)');
      grad.addColorStop(0.65, 'rgba(0,0,0,0.65)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(ix, iy, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    lastPosRef.current = { x, y };
  };

  return (
    <section
      id="section-7"
      className="editorial-paper relative bg-[#FAF7F2] px-4 py-24 text-[#1C1C1C] sm:px-6 sm:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#8E6A2C]">
              Interactive Brush Reveal
            </span>
            <h2 className="font-playfair mt-1 text-3xl font-semibold sm:text-4xl">
              Wishing you the <span className="italic text-[#8F192B]">best day</span>
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setRevealedAll(true);
                const canvas = canvasRef.current;
                const ctx = canvas?.getContext('2d');
                if (canvas && ctx) {
                  ctx.clearRect(0, 0, canvas.width, canvas.height);
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A45C]/45 bg-[#FFFDF9] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#1C1C1C] shadow-sm transition hover:bg-[#C9A45C]/15"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#C88A36]" />
              <span>Reveal Photo</span>
            </button>
            <button
              type="button"
              onClick={() => {
                lastPosRef.current = null;
                paintCreamOverlay();
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#1C1C1C]/15 bg-white/70 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#4A4036] transition hover:bg-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Interactive Reveal Canvas Area */}
        <div
          ref={containerRef}
          onPointerMove={(e) => eraseAt(e.clientX, e.clientY)}
          onPointerLeave={() => {
            lastPosRef.current = null;
            setCursorPos((p) => ({ ...p, visible: false }));
          }}
          onTouchMove={(e) => {
            if (e.touches[0]) {
              eraseAt(e.touches[0].clientX, e.touches[0].clientY);
            }
          }}
          onTouchEnd={() => {
            lastPosRef.current = null;
          }}
          className="relative aspect-[4/5] max-h-[600px] w-full cursor-none touch-none overflow-hidden rounded-[2rem] border border-[#C9A45C]/35 bg-[#FAF7F2] shadow-[0_24px_65px_rgba(28,24,20,0.14)] sm:aspect-[16/10]"
        >
          {/* Underlying Photo: hero-reveal/2.jpg */}
          <img
            src={revealImg}
            alt="Hidden portrait of Muteba"
            className="pointer-events-none h-full w-full select-none object-cover"
          />

          {/* Subtle vignette caption visible once uncovered */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent p-6 text-white">
            <p className="font-playfair text-2xl italic sm:text-3xl">
              Happy Birthday, Muteba ✨
            </p>
          </div>

          {/* Erasable Cream + Typography Overlay Canvas */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 h-full w-full transition-opacity duration-500"
          />

          {/* Soft Gold Brush Halo Cursor */}
          {cursorPos.visible && !revealedAll && (
            <div
              style={{
                left: cursorPos.x,
                top: cursorPos.y,
                transform: 'translate(-50%, -50%)',
              }}
              className="pointer-events-none absolute z-20 h-24 w-24 rounded-full border border-[#C9A45C]/70 bg-[#C9A45C]/10 shadow-[0_0_25px_rgba(201,164,92,0.3)] backdrop-blur-[1px]"
            />
          )}
        </div>
      </div>
    </section>
  );
}
