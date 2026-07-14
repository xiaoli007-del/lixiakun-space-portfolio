import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function AstronautInteractive() {
  const suitRef = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const target = suitRef.current;
    if (!target) return;
    const ctx = gsap.context(() => {
      gsap.to(target, {
        y: -16,
        rotate: 2,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    });
    return () => ctx.revert();
  }, []);

  function handlePointerMove(event: React.PointerEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    gsap.to(event.currentTarget, {
      rotateY: x * 10,
      rotateX: -y * 8,
      duration: 0.35,
      ease: 'power2.out',
    });
  }

  function resetTilt(event: React.PointerEvent<HTMLButtonElement>) {
    gsap.to(event.currentTarget, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.45,
      ease: 'power2.out',
    });
  }

  return (
    <div className="absolute right-[4%] top-[34%] z-20 hidden md:block">
      <button
        ref={suitRef}
        type="button"
        onClick={() => setActive((value) => !value)}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        className="relative h-[25rem] w-[20rem] origin-center cursor-pointer"
        aria-label="宇航员交互"
      >
        <span className="absolute left-16 top-2 h-28 w-28 rounded-full border-[5px] border-black bg-white shadow-[inset_-15px_-10px_0_#d9d9d3]">
          <span className="absolute left-4 top-8 h-16 w-20 rounded-[50%] bg-black shadow-[inset_16px_8px_0_rgba(255,255,255,0.08)]" />
        </span>
        <span className="absolute left-[5.2rem] top-[8rem] h-32 w-24 rounded-[28px] border-[5px] border-black bg-white shadow-[inset_-16px_-8px_0_#deded8]">
          <span className="absolute left-5 top-6 h-4 w-4 rounded-full border border-black" />
          <span className="absolute right-5 top-6 h-4 w-4 rounded-full bg-black" />
          <span className="absolute bottom-5 left-4 right-4 h-8 border border-black bg-white" />
        </span>
        <span className="absolute left-8 top-[10rem] h-20 w-12 -rotate-[32deg] rounded-full border-[5px] border-black bg-white" />
        <span className="absolute right-9 top-[9.5rem] h-24 w-12 rotate-[48deg] rounded-full border-[5px] border-black bg-white" />
        <span className="absolute bottom-16 left-20 h-28 w-11 rotate-12 rounded-full border-[5px] border-black bg-white" />
        <span className="absolute bottom-16 right-24 h-28 w-11 -rotate-12 rounded-full border-[5px] border-black bg-white" />
        <span className="absolute right-2 top-28 h-20 w-16 rounded-[18px] border-[5px] border-black bg-white shadow-[inset_-8px_-5px_0_#d8d8d2]" />
        <span className="absolute right-0 top-44 h-1 w-28 rotate-12 bg-black" />
      </button>

      <div className="hud-card absolute -bottom-8 right-12 w-56 px-4 py-3">
        <p className="font-display text-sm font-black">LIXIAKUN</p>
        <p className="font-mono text-[10px] font-bold">UI/UX DESIGNER</p>
        <p className="font-mono text-[10px] font-bold">FRONT-END DEVELOPER</p>
        <p className="mt-2 font-mono text-[10px] text-black/48">
          {active ? 'SIGNAL LOCKED · READY' : 'CLICK ASTRONAUT'}
        </p>
      </div>
    </div>
  );
}
