import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import AlienAssistant from './AlienAssistant';
import AstronautInteractive from './AstronautInteractive';
import SpaceOrnaments from '../space/SpaceOrnaments';

export default function HeroSection() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-hero-stagger]', {
        opacity: 0,
        y: 24,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="home"
      className="section-shell relative z-10 flex items-center overflow-hidden px-6 pb-40 pt-28 md:px-12 md:pb-36 md:pt-32 lg:px-16 2xl:px-64"
    >
      <SpaceOrnaments />
      <AlienAssistant />
      <AstronautInteractive />

      <div className="relative z-10 max-w-[980px]">
        <p data-hero-stagger className="mb-4 font-mono text-xs font-bold tracking-[0.34em] text-black/58">
          ◆ PERSONAL SPACE · 2026
        </p>
        <h1
          data-hero-stagger
          className="ink-shadow font-display text-[clamp(3.35rem,7.35vw,8.35rem)] font-black uppercase leading-[0.82] tracking-[-0.055em] text-white"
        >
          EXPLORE
          <span className="block">THE LIXIAKUN&apos;S</span>
          <span className="block">SPACE</span>
        </h1>
        <div data-hero-stagger className="mt-8 max-w-md pl-1 md:mt-11">
          <p className="text-lg font-black">你好，我是 LIXIAKUN</p>
          <p className="mt-3 text-sm font-semibold leading-7 text-black/72">
            我热爱设计与技术，喜欢用代码与创意探索无限可能。
            欢迎来到我的个人空间，一起探索我的宇宙。
          </p>
        </div>
        <div data-hero-stagger className="mt-7 flex flex-wrap items-center gap-5">
          <a
            href="#works"
            className="group inline-flex items-center gap-5 font-display text-lg font-black"
          >
            探索我的作品
            <span className="grid h-11 w-11 place-items-center rounded-full border border-black transition-transform group-hover:translate-x-1 group-hover:bg-black group-hover:text-white">
              →
            </span>
          </a>
          <div className="hud-card hidden px-4 py-3 font-mono text-[11px] font-bold sm:block">
            DESIGN
            <span className="block">CODE</span>
            <span className="block">IDEA</span>
          </div>
        </div>
      </div>
    </section>
  );
}
