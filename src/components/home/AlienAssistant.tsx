import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const messages = [
  '你好，我是 LIXI AI。',
  '我会带你浏览作品星系。',
  '点击上方导航可以跳到不同舱室。',
];

export default function AlienAssistant() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const alienRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!alienRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(alienRef.current, {
        y: -10,
        duration: 2.2,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
      });
    });
    return () => ctx.revert();
  }, []);

  function handleClick() {
    setOpen(true);
    setIndex((value) => (value + 1) % messages.length);
  }

  return (
    <div className="absolute bottom-[4%] left-[2%] z-20 hidden origin-bottom-left scale-[0.68] sm:block lg:left-[4%] lg:scale-75 2xl:bottom-[13%] 2xl:left-[6%] 2xl:scale-100">
      {open && (
        <div className="hud-card mb-3 w-56 px-4 py-3 font-mono text-xs font-bold leading-relaxed shadow-xl">
          <p>{messages[index]}</p>
          <p className="mt-2 text-[10px] text-black/45">AI ASSISTANT ONLINE</p>
        </div>
      )}

      <button
        ref={alienRef}
        type="button"
        onClick={handleClick}
        className="group relative flex h-52 w-48 items-end justify-center text-left"
        aria-label="打开外星 AI 助手"
      >
        <span className="absolute bottom-0 h-16 w-56 rounded-[50%] bg-black" />
        <span className="absolute bottom-5 h-44 w-32 rounded-[45%_45%_36%_36%] border-2 border-black bg-white shadow-[inset_-18px_0_0_#e1e1dc] transition-transform group-hover:scale-105">
          <span className="absolute left-1/2 top-8 h-20 w-28 -translate-x-1/2 rounded-[50%] border-2 border-black bg-white" />
          <span className="absolute left-7 top-16 h-7 w-8 rounded-[50%] bg-black" />
          <span className="absolute right-7 top-16 h-7 w-8 rounded-[50%] bg-black" />
          <span className="absolute left-1/2 top-[102px] h-px w-9 -translate-x-1/2 bg-black" />
          <span className="absolute left-3 top-1 h-16 w-px -rotate-12 bg-black" />
          <span className="absolute right-3 top-1 h-16 w-px rotate-12 bg-black" />
        </span>
        <span className="absolute bottom-10 grid h-20 w-28 place-items-center border border-black bg-black/85 font-mono text-[9px] font-bold leading-tight text-white shadow-[0_0_18px_rgba(0,0,0,0.28)]">
          LIXI AI
          <span className="text-white/60">TAP ME</span>
        </span>
      </button>
    </div>
  );
}
